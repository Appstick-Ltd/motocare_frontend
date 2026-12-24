import * as THREE from "three";
import { legAt } from "./trip";

/**
 * The city of the landing page: a paper-white model town with one navy route
 * running through it. The car, the camera and the light follow the scroll.
 */

const AMBER = 0xffb84d;
const SKY = 0xebeff6;

const GRID = 36; // distance between two streets
const ROAD = 9;
const UP = new THREE.Vector3(0, 1, 0);

type Block = readonly [number, number];
const key = ([i, j]: Block) => `${i},${j}`;

// Blocks that hold something else than ordinary buildings.
const HOME: Block = [-1, -2];
const FUEL: Block = [-1, 0];
const GARAGE: Block = [1, 0];
const TOWN: Block = [1, 2];
const FLAG: Block = [3, 2];
const RIVER_ROW = 1;
const BRIDGES = [-4, -1, 2, 5, 8];

const centre = ([i, j]: Block) =>
  new THREE.Vector3((i + 0.5) * GRID, 0, (j + 0.5) * GRID);

export interface City {
  /** Scroll position, 0..1. */
  setProgress(p: number): void;
  setVisible(visible: boolean): void;
  /** -1..1 from the middle of the screen; turns the view slightly. */
  setPointer(x: number, y: number): void;
  dispose(): void;
}

interface Options {
  onReady?: () => void;
  /** Skips the opening animation. */
  still?: boolean;
}

function random(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** The route: streets with rounded corners. */
function buildRoute() {
  const points = [
    [-230, -36],
    [0, -36],
    [0, 36],
    [72, 36],
    [72, 108],
    [330, 108],
  ].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const path = new THREE.CurvePath<THREE.Vector3>();
  const radius = 9;
  let from = points[0];
  for (let i = 1; i < points.length; i++) {
    const corner = points[i];
    if (i === points.length - 1) {
      path.add(new THREE.LineCurve3(from, corner));
      break;
    }
    const before = corner
      .clone()
      .add(points[i - 1].clone().sub(corner).setLength(radius));
    const after = corner
      .clone()
      .add(points[i + 1].clone().sub(corner).setLength(radius));
    path.add(new THREE.LineCurve3(from, before));
    path.add(new THREE.QuadraticBezierCurve3(before, corner, after));
    from = after;
  }
  path.arcLengthDivisions = 600;
  return path;
}

/** Flat band along the route between `inner` and `outer` from its middle. */
function band(
  path: THREE.CurvePath<THREE.Vector3>,
  width: number,
  y: number,
  steps: number,
) {
  const position: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const p = path.getPointAt(u);
    const side = path.getTangentAt(u).cross(UP).setLength(width / 2);
    position.push(p.x - side.x, y, p.z - side.z, p.x + side.x, y, p.z + side.z);
    if (i < steps) {
      const k = i * 2;
      index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Lets instanced boxes grow out of the ground in a wave from the start of the
 * route, and draws windows on the walls when `windows` is set.
 */
function growing(
  material: THREE.MeshStandardMaterial,
  uniforms: { uGrow: { value: number }; uDusk: { value: number } },
  windows: boolean,
) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uGrow;
        varying vec3 vPlace;
        varying vec3 vFace;
        varying float vTop;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        float wave = length(instanceMatrix[3].xz - vec2(-20.0, -10.0)) / 260.0;
        transformed.y *= smoothstep(wave, wave + 0.4, uGrow * 1.4);
        vec4 place = instanceMatrix * vec4(transformed, 1.0);
        vPlace = place.xyz;
        vTop = instanceMatrix[1][1];
        vFace = normal;`,
      );
    if (!windows) return;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uDusk;
        varying vec3 vPlace;
        varying vec3 vFace;
        varying float vTop;
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
        }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float lit = 0.0;
        if (abs(vFace.y) < 0.5) {
          float along = abs(vFace.x) > 0.5 ? vPlace.z : vPlace.x;
          vec2 grid = vec2(along / 1.9, vPlace.y / 2.5);
          vec2 cell = fract(grid);
          vec2 soft = fwidth(grid) + 0.001;
          vec2 edge =
            smoothstep(vec2(0.24, 0.3) - soft, vec2(0.24, 0.3) + soft, cell) *
            (1.0 - smoothstep(vec2(0.76, 0.74) - soft, vec2(0.76, 0.74) + soft, cell));
          float pane = edge.x * edge.y
            * step(1.4, vPlace.y) * step(vPlace.y, vTop - 1.6)
            * (1.0 - smoothstep(0.35, 0.75, max(soft.x, soft.y)));
          float who = hash(floor(grid) + floor(vPlace.xz * 0.02));
          diffuseColor.rgb = mix(
            diffuseColor.rgb, diffuseColor.rgb * vec3(0.72, 0.78, 0.9), pane * 0.8);
          lit = pane * step(0.62, who) * uDusk;
        }`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0, 0.62, 0.2) * lit * 0.75;`,
      );
  };
  return material;
}

const ICONS = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7",
  fuel: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-7a2 2 0 0 0-.6-1.4L18 5M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16M2 21h13M3 9h11",
  wrench:
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1c.3-.3.9-.2 1 .2a6 6 0 0 1-8.3 7.1l-7.9 7.9a1 1 0 0 1-3-3l7.9-7.9a6 6 0 0 1 7.1-8.3c.4.1.5.7.2 1z",
  pin: "M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  flag: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.3 2q2 0 3.1-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.5",
};

/** Map pin as in the app, always facing the camera. */
function pin(icon: keyof typeof ICONS, colour: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 152;
  const c = canvas.getContext("2d")!;
  c.beginPath();
  c.roundRect(6, 6, 116, 116, 24);
  c.moveTo(82, 116);
  c.lineTo(64, 146);
  c.lineTo(46, 116);
  c.closePath();
  c.lineJoin = "round";
  c.strokeStyle = "#fff";
  c.lineWidth = 11;
  c.stroke();
  c.fillStyle = colour;
  c.fill();
  c.translate(34, 34);
  c.scale(2.5, 2.5);
  c.lineWidth = 1.9;
  c.lineCap = "round";
  c.stroke(new Path2D(ICONS[icon]));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map, depthTest: false, fog: false }),
  );
  sprite.center.set(0.5, 0);
  sprite.scale.set(5.8, 6.9, 1);
  sprite.renderOrder = 5;
  return sprite;
}

function box(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y + h / 2, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** Side view extruded across the car, with soft edges. */
function extrude(shape: THREE.Shape, width: number, bevel: number) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10,
  });
  geometry.translate(0, 0, -(width - bevel * 2) / 2);
  return geometry;
}

function buildCar() {
  const car = new THREE.Group();
  const body = new THREE.Group();
  car.add(body);
  const paint = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.05,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x1d2740,
    roughness: 0.12,
    metalness: 0.3,
  });
  const trim = new THREE.MeshStandardMaterial({ color: 0x20283a, roughness: 0.6 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x1a1f2c, roughness: 0.9 });
  const rim = new THREE.MeshStandardMaterial({
    color: 0xc9d0dc,
    roughness: 0.3,
    metalness: 0.5,
  });
  const lamp = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff1d0,
    emissiveIntensity: 0.9,
  });
  const tail = new THREE.MeshStandardMaterial({
    color: 0xd4252a,
    emissive: 0xd4252a,
    emissiveIntensity: 0.5,
  });

  // Front is +x; wheel arches are cut out of the lower edge.
  const lower = new THREE.Shape();
  lower.moveTo(-2.2, 0.36);
  lower.lineTo(-1.86, 0.34);
  lower.absarc(-1.4, 0.34, 0.45, Math.PI, 0, true);
  lower.lineTo(0.97, 0.34);
  lower.absarc(1.42, 0.34, 0.45, Math.PI, 0, true);
  lower.lineTo(2.2, 0.36);
  lower.quadraticCurveTo(2.32, 0.5, 2.27, 0.68);
  lower.quadraticCurveTo(2.2, 0.82, 1.85, 0.87);
  lower.quadraticCurveTo(1.4, 0.93, 0.95, 0.96);
  lower.lineTo(-1.6, 1.0);
  lower.quadraticCurveTo(-2.15, 1.0, -2.25, 0.9);
  lower.quadraticCurveTo(-2.33, 0.6, -2.2, 0.36);
  const lowerMesh = new THREE.Mesh(extrude(lower, 1.84, 0.08), paint);

  const cabin = new THREE.Shape();
  cabin.moveTo(-1.72, 0.95);
  cabin.quadraticCurveTo(-1.15, 1.36, -0.75, 1.4);
  cabin.quadraticCurveTo(-0.2, 1.45, 0.2, 1.38);
  cabin.quadraticCurveTo(0.6, 1.26, 1.08, 0.93);
  cabin.closePath();
  const cabinMesh = new THREE.Mesh(extrude(cabin, 1.56, 0.1), glass);

  const roof = new THREE.Shape();
  roof.moveTo(-1.2, 1.38);
  roof.quadraticCurveTo(-0.25, 1.5, 0.35, 1.36);
  roof.quadraticCurveTo(0.1, 1.55, -0.3, 1.56);
  roof.quadraticCurveTo(-0.8, 1.56, -1.2, 1.38);
  const roofMesh = new THREE.Mesh(extrude(roof, 1.5, 0.05), paint);
  body.add(lowerMesh, cabinMesh, roofMesh);

  // Door pillar, grille, bumper lines, plates and lights.
  for (const side of [-1, 1]) {
    const pillar = box(0.07, 0.44, 0.03, paint, -0.32, 0.98, side * 0.785);
    pillar.rotation.x = side * -0.12;
    body.add(pillar);
    body.add(box(2.5, 0.03, 0.02, trim, -0.1, 0.88, side * 0.925));
    body.add(box(0.12, 0.13, 0.52, lamp, 2.24, 0.66, side * 0.6));
    body.add(box(0.08, 0.11, 0.6, tail, -2.3, 0.77, side * 0.56));
    body.add(box(0.18, 0.12, 0.2, paint, 0.72, 0.98, side * 0.98));
  }
  body.add(box(0.1, 0.2, 0.86, trim, 2.27, 0.42, 0));
  body.add(box(0.03, 0.1, 0.42, lamp, 2.33, 0.47, 0));

  const wheels: THREE.Group[] = [];
  const steering: THREE.Group[] = [];
  for (const x of [-1.4, 1.42]) {
    for (const z of [-0.82, 0.82]) {
      const mount = new THREE.Group();
      mount.position.set(x, 0.35, z);
      const wheel = new THREE.Group();
      const tyre = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 0.24, 28),
        rubber,
      );
      tyre.rotation.x = Math.PI / 2;
      wheel.add(tyre);
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.23, 0.23, 0.26, 20),
        rim,
      );
      hub.rotation.x = Math.PI / 2;
      wheel.add(hub);
      for (let i = 0; i < 5; i++) {
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 0.2, 0.28),
          rubber,
        );
        spoke.rotation.z = (i / 5) * Math.PI * 2 + 0.3;
        spoke.position.set(
          -Math.sin(spoke.rotation.z) * 0.13,
          Math.cos(spoke.rotation.z) * 0.13,
          0,
        );
        wheel.add(spoke);
      }
      mount.add(wheel);
      car.add(mount);
      wheels.push(wheel);
      if (x > 0) steering.push(mount);
    }
  }

  // Soft contact shadow; the sun's shadow map is only drawn once.
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const c = shade.getContext("2d")!;
  const gradient = c.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, "rgba(6,11,28,.75)");
  gradient.addColorStop(0.55, "rgba(6,11,28,.5)");
  gradient.addColorStop(1, "rgba(6,11,28,0)");
  c.fillStyle = gradient;
  c.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 3.1),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(shade),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  shadow.renderOrder = 1;
  car.add(shadow);

  car.scale.setScalar(1.85);
  return { car, body, wheels, steering };
}

function buildPlaces(scene: THREE.Scene) {
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  const wall = new THREE.MeshStandardMaterial({ color: 0xe9edf5, roughness: 0.9 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xf5a11f, roughness: 0.7 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x12a486, roughness: 0.7 });
  const navy = new THREE.MeshStandardMaterial({ color: 0x26376b, roughness: 0.7 });
  const red = new THREE.MeshStandardMaterial({ color: 0xc9463d, roughness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3a4666, roughness: 0.6 });

  const group = (block: Block) => {
    const g = new THREE.Group();
    g.position.copy(centre(block));
    g.position.y = 0.3;
    scene.add(g);
    return g;
  };

  const home = group(HOME);
  home.add(box(13, 6, 10, white, 0, 0, 2));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(10.6, 5, 4), red);
  roof.rotation.y = Math.PI / 4;
  roof.scale.z = 0.8;
  roof.position.set(0, 8.5, 2);
  roof.castShadow = true;
  home.add(roof, box(2.4, 3.6, 0.3, navy, 0, 0, 7.1));
  for (const x of [-4, 4]) home.add(box(2.6, 1.8, 0.3, dark, x, 2.4, 7.1));
  const homePin = pin("home", "#17244C");
  homePin.position.set(0, 12, 2);
  home.add(homePin);

  const fuel = group(FUEL);
  fuel.add(box(15, 1.2, 17, white, 2, 6.4, 0), box(15.4, 0.7, 17.4, amber, 2, 5.8, 0));
  for (const x of [-3, 7]) for (const z of [-6, 6]) fuel.add(box(0.7, 5.8, 0.7, wall, x, 0, z));
  for (const z of [-4, 4]) {
    fuel.add(box(2, 0.3, 4.4, wall, 2, 0, z));
    fuel.add(box(1.3, 2.7, 2, amber, 2, 0.3, z), box(1.4, 0.8, 1.3, dark, 2, 1.9, z));
  }
  fuel.add(box(5, 4.6, 14, white, -9.5, 0, 0), box(0.3, 2.2, 10, dark, -6.9, 1.2, 0));
  const fuelPin = pin("fuel", "#EB8D00");
  fuelPin.position.set(2, 8.4, 0);
  fuel.add(fuelPin);

  const garage = group(GARAGE);
  garage.add(box(20, 7, 12, white, 0, 0, 2), box(20.6, 1.3, 12.6, teal, 0, 7, 2));
  for (const x of [-6, 0.4, 6.8]) {
    garage.add(box(5.2, 4.6, 0.3, dark, x, 0, 8.1));
    for (const y of [1.1, 2.3, 3.5]) garage.add(box(5.2, 0.12, 0.34, wall, x, y, 8.15));
  }
  const garagePin = pin("wrench", "#0F9B7E");
  garagePin.position.set(0, 9.4, 4);
  garage.add(garagePin);

  const town = group(TOWN);
  // The houses themselves are among the instanced buildings, for the windows.
  town.add(box(9.6, 1, 9.6, navy, 2, 16, -4), box(12.4, 0.6, 7.4, amber, 2, 7, 6));
  const townPin = pin("pin", "#3A5FC4");
  townPin.position.set(2, 17.2, -4);
  town.add(townPin);

  // Car park at the end of the trip.
  const park = group(FLAG);
  park.add(box(25, 0.12, 20, dark, 0, 0, 2));
  for (let i = -3; i <= 3; i++) park.add(box(0.22, 0.05, 8, white, i * 4, 0.12, 6));
  for (const x of [-10, 6]) park.add(box(2.7, 0.9, 5, x < 0 ? red : navy, x, 0.6, 6), box(2.4, 0.8, 2.6, wall, x, 1.5, 6.2));
  park.add(box(0.35, 11, 0.35, white, -1, 0, -3));
  const flagPin = pin("flag", "#C92A2A");
  flagPin.position.set(-1, 11, -3);
  flagPin.scale.multiplyScalar(1.2);
  park.add(flagPin);
}

// ---- camera -----------------------------------------------------------------

interface View {
  /** Position on the route, 0..1. */
  u: number;
  /** What the camera looks at, relative to the car. */
  ahead: [number, number, number];
  distance: number;
  /** Degrees around and above the car. */
  turn: number;
  height: number;
  /** Where that point is on the screen, from the middle (-0.5..0.5). */
  shift: [number, number];
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function createCity(canvas: HTMLCanvasElement, options: Options = {}): City {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.6 : 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const day = new THREE.Color(SKY);
  const dusk = new THREE.Color(0xf9e6cb);
  const haze = day.clone();
  scene.background = haze;
  scene.fog = new THREE.Fog(haze, 130, 300);

  const sky = new THREE.HemisphereLight(0xffffff, 0xcad5ea, 1.72);
  const sun = new THREE.DirectionalLight(0xfff3e0, 1.85);
  sun.position.set(-70, 120, 60);
  sun.target.position.set(30, 0, 36);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 2048 : 4096);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.25;
  Object.assign(sun.shadow.camera, {
    left: -150,
    right: 150,
    top: 150,
    bottom: -150,
    near: 1,
    far: 340,
  });
  scene.add(sky, sun, sun.target);

  const uniforms = { uGrow: { value: options.still ? 1 : 0 }, uDusk: { value: 0 } };
  const route = buildRoute();
  const length = route.getLength();

  // Ground, river and bridges.
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900),
    new THREE.MeshStandardMaterial({ color: 0xf1f4fa, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const water = new THREE.MeshStandardMaterial({ color: 0xa9cdf0, roughness: 0.35 });
  const quay = new THREE.MeshStandardMaterial({ color: 0xd5dce8, roughness: 1 });
  for (let i = 1; i < BRIDGES.length; i++) {
    const from = BRIDGES[i - 1] * GRID + 6;
    const to = BRIDGES[i] * GRID - 6;
    const river = new THREE.Mesh(new THREE.PlaneGeometry(to - from, 20), water);
    river.rotation.x = -Math.PI / 2;
    river.position.set((from + to) / 2, 0.05, (RIVER_ROW + 0.5) * GRID);
    scene.add(river);
    for (const z of [-10.6, 10.6]) {
      scene.add(
        box(to - from, 0.7, 1.2, quay, (from + to) / 2, 0, (RIVER_ROW + 0.5) * GRID + z),
      );
    }
  }
  for (const i of BRIDGES) {
    for (const x of [-5.4, 5.4]) {
      scene.add(box(0.7, 1.5, 24, quay, i * GRID + x, 0, (RIVER_ROW + 0.5) * GRID));
    }
  }

  // ---- buildings ------------------------------------------------------------
  const rnd = random(20261);
  const special = new Set([HOME, FUEL, GARAGE, TOWN, FLAG].map(key));
  const samples = route.getSpacedPoints(160);
  // The camera looks from the south-east; keep the view of the route clear.
  const toCamera = new THREE.Vector2(0.62, 0.78).normalize();

  interface Lot {
    x: number;
    z: number;
    w: number;
    d: number;
    h: number;
    tone: number;
  }
  /** How far something in front of the route is from it, seen from the camera. */
  const inFront = (x: number, z: number, reach: number) => {
    let nearest = Infinity;
    for (const s of samples) {
      const dx = x - s.x;
      const dz = z - s.z;
      const along = dx * toCamera.x + dz * toCamera.y;
      const across = Math.abs(dx * toCamera.y - dz * toCamera.x);
      if (along > -2 && across < reach + 6) nearest = Math.min(nearest, along - reach);
    }
    return nearest;
  };
  const lots: Lot[] = [];
  const lawns: Lot[] = [];
  const slabs: THREE.Matrix4[] = [];
  const greens: THREE.Matrix4[] = [];
  const trees: [number, number, number][] = [];
  const side = GRID - ROAD - 1;

  for (let i = -7; i <= 8; i++) {
    for (let j = -7; j <= 7; j++) {
      if (j === RIVER_ROW) continue;
      const c = centre([i, j]);
      const at = new THREE.Matrix4().makeTranslation(c.x, 0, c.z);
      const seed = rnd();
      if (special.has(key([i, j]))) {
        slabs.push(at);
        for (const [x, z] of [[-11, -11], [11, -11]]) {
          trees.push([c.x + x, c.z + z, 0.8 + rnd() * 0.4]);
        }
        continue;
      }
      if (seed < 0.14) {
        greens.push(at);
        for (let n = 0; n < 16; n++) {
          const x = c.x + (rnd() - 0.5) * (side - 4);
          const z = c.z + (rnd() - 0.5) * (side - 4);
          const size = 0.8 + rnd() * 0.8;
          if (inFront(x, z, 2) > 14) trees.push([x, z, size]);
        }
        continue;
      }
      slabs.push(at);
      const cutX = (rnd() - 0.5) * 7;
      const cutZ = (rnd() - 0.5) * 7;
      const half = side / 2 - 1.2;
      const rects =
        seed < 0.4
          ? [[-half, -half, half, cutZ], [-half, cutZ, cutX, half], [cutX, cutZ, half, half]]
          : seed < 0.7
            ? [[-half, -half, cutX, cutZ], [cutX, -half, half, cutZ], [-half, cutZ, half, half]]
            : [[-half, -half, cutX, cutZ], [cutX, -half, half, cutZ], [-half, cutZ, cutX, half], [cutX, cutZ, half, half]];
      for (const [x0, z0, x1, z1] of rects) {
        const lot: Lot = {
          x: c.x + (x0 + x1) / 2,
          z: c.z + (z0 + z1) / 2,
          w: x1 - x0 - 1.4,
          d: z1 - z0 - 1.4,
          h: 6 + rnd() ** 2.2 * 30,
          tone: rnd(),
        };
        const reach = Math.hypot(lot.w, lot.d) / 2;
        lot.h = Math.min(lot.h, Math.max(3, (inFront(lot.x, lot.z, reach) - 3) * 0.62));
        // Too low for a house: leave it as a lawn.
        if (lot.h < 5) {
          lawns.push(lot);
          if (lot.w > 6 && lot.d > 6 && inFront(lot.x, lot.z, 2) > 11) trees.push([lot.x, lot.z, 0.7 + rnd() * 0.3]);
        } else {
          lots.push(lot);
        }
      }
    }
  }
  const town = centre(TOWN);
  for (const [x, z, w, d, h] of [
    [2, -4, 9, 9, 16],
    [2, 6, 12, 7, 7],
    [-8, 2, 6, 10, 10],
  ]) {
    lots.push({ x: town.x + x, z: town.z + z, w, d, h, tone: 0 });
  }

  const unit = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const instanced = (
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    matrices: THREE.Matrix4[],
    shadow = true,
  ) => {
    const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
    matrices.forEach((m, n) => mesh.setMatrixAt(n, m));
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  const place = (x: number, y: number, z: number, w: number, h: number, d: number) =>
    new THREE.Matrix4()
      .makeScale(w, h, d)
      .premultiply(new THREE.Matrix4().makeTranslation(x, y, z));

  instanced(
    new THREE.BoxGeometry(side, 0.3, side).translate(0, 0.15, 0),
    new THREE.MeshStandardMaterial({ color: 0xdce3ee, roughness: 1 }),
    slabs,
    false,
  );
  instanced(
    new THREE.BoxGeometry(side, 0.3, side).translate(0, 0.15, 0),
    new THREE.MeshStandardMaterial({ color: 0xc4e3c8, roughness: 1 }),
    greens,
    false,
  );

  instanced(
    unit,
    new THREE.MeshStandardMaterial({ color: 0xcfe8d2, roughness: 1 }),
    lawns.map((l) => place(l.x, 0, l.z, l.w, 0.42, l.d)),
    false,
  );
  const walls = instanced(
    unit,
    growing(new THREE.MeshStandardMaterial({ roughness: 0.85 }), uniforms, true),
    lots.map((l) => place(l.x, 0.3, l.z, l.w, l.h, l.d)),
  );
  const tones = [0xffffff, 0xf4f6fb, 0xe6ebf5, 0xf8efe2].map((c) => new THREE.Color(c));
  const sand = new THREE.Color(0xffd797);
  const slate = new THREE.Color(0x8292bd);
  lots.forEach((l, n) =>
    walls.setColorAt(
      n,
      l.tone > 0.95 ? sand : l.tone > 0.92 ? slate : tones[Math.floor(l.tone * 40) % 4],
    ),
  );
  // Parapets and machines on the roofs.
  instanced(
    unit,
    growing(new THREE.MeshStandardMaterial({ color: 0xdbe2ee, roughness: 0.9 }), uniforms, false),
    lots
      .filter((l) => l.h > 7 && l.w > 6 && l.d > 5)
      .map((l) =>
        place(
          l.x + (l.tone - 0.5) * l.w * 0.4,
          0,
          l.z - l.d * 0.16,
          l.w * 0.34,
          l.h + 1.9,
          l.d * 0.3,
        ),
      ),
  );
  instanced(
    new THREE.IcosahedronGeometry(1.7, 1).translate(0, 3, 0),
    growing(
      new THREE.MeshStandardMaterial({ color: 0x86c295, roughness: 1, flatShading: true }),
      uniforms,
      false,
    ),
    trees.map(([x, z, s]) => place(x, 0.3, z, s, s, s)),
  );
  instanced(
    new THREE.CylinderGeometry(0.22, 0.28, 2, 6).translate(0, 1, 0),
    new THREE.MeshStandardMaterial({ color: 0x9a8570, roughness: 1 }),
    trees.map(([x, z, s]) => place(x, 0.3, z, s, s, s)),
  );
  buildPlaces(scene);

  // ---- route ------------------------------------------------------------------
  const steps = 900;
  const asphalt = new THREE.Mesh(
    band(route, 7.6, 0.07, steps),
    new THREE.MeshStandardMaterial({ color: 0x22315f, roughness: 0.95 }),
  );
  asphalt.receiveShadow = true;
  const kerb = new THREE.Mesh(
    band(route, 8.5, 0.055, steps),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
  );
  scene.add(kerb, asphalt);
  const dashCount = Math.floor(length / 6);
  const dashes = instanced(
    new THREE.BoxGeometry(2.8, 0.02, 0.34),
    new THREE.MeshBasicMaterial({ color: AMBER }),
    Array.from({ length: dashCount }, (_, n) => {
      const u = (n + 0.5) / dashCount;
      const p = route.getPointAt(u);
      const t = route.getTangentAt(u);
      return new THREE.Matrix4()
        .makeRotationY(-Math.atan2(t.z, t.x))
        .setPosition(p.x, 0.09, p.z);
    }),
    false,
  );
  const drawRoute = (k: number) => {
    const quads = Math.floor(steps * k);
    asphalt.geometry.setDrawRange(0, quads * 6);
    kerb.geometry.setDrawRange(0, quads * 6);
    dashes.count = Math.floor(dashCount * k);
  };

  const { car, body, wheels, steering } = buildCar();
  scene.add(car);

  const near = (x: number, z: number) => {
    // Position on the route closest to a point.
    let best = 0;
    let gap = Infinity;
    for (let i = 0; i <= 800; i++) {
      const d = route.getPointAt(i / 800).distanceToSquared(new THREE.Vector3(x, 0, z));
      if (d < gap) {
        gap = d;
        best = i / 800;
      }
    }
    return best;
  };

  // ---- views ------------------------------------------------------------------
  const camera = new THREE.PerspectiveCamera(26, 1, 5, 600);
  const views = (portrait: boolean): View[] =>
    portrait
      ? [
          { u: near(-20, -36), ahead: [20, 0, 26], distance: 200, turn: 38, height: 40, shift: [0.04, 0.34] },
          { u: near(0, 18), ahead: [-4, 0, 0], distance: 96, turn: 52, height: 34, shift: [-0.12, 0.02] },
          { u: near(48, 36), ahead: [2, 0, -6], distance: 96, turn: 30, height: 34, shift: [-0.02, 0.02] },
          { u: near(72, 84), ahead: [-5, 2, 0], distance: 104, turn: 54, height: 36, shift: [-0.12, 0.02] },
          { u: near(122, 108), ahead: [0, 2, -6], distance: 104, turn: 28, height: 35, shift: [-0.02, 0.02] },
        ]
      : [
          { u: near(-14, -36), ahead: [22, 0, 26], distance: 205, turn: 40, height: 37, shift: [0.27, 0.03] },
          { u: near(0, 18), ahead: [-3, 0, 0], distance: 88, turn: 52, height: 31, shift: [0.07, 0.06] },
          { u: near(48, 36), ahead: [2, 0, -6], distance: 88, turn: 30, height: 31, shift: [0.03, 0.06] },
          { u: near(72, 84), ahead: [-4, 2, 0], distance: 112, turn: 55, height: 33, shift: [0.075, 0.13] },
          { u: near(122, 108), ahead: [0, 2, -6], distance: 98, turn: 26, height: 32, shift: [0.03, 0.06] },
        ];
  const gate = near(-78, -36); // where the car comes into view
  let poses: View[] = [];
  let width = 1;
  let heightPx = 1;

  const resize = () => {
    const box = canvas.parentElement!.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return;
    width = box.width;
    heightPx = box.height;
    renderer.setSize(width, heightPx, false);
    camera.aspect = width / heightPx;
    poses = views(camera.aspect < 0.85);
    dirty = true;
  };

  const target = new THREE.Vector3();
  const pointer = { x: 0, y: 0, toX: 0, toY: 0 };
  let dirty = true;
  let progress = 0;
  let shown = 0;
  let intro = options.still ? 1 : 0;
  let lastU = -1;

  function pose() {
    const leg = legAt(shown);
    const i = Math.min(Math.floor(leg), poses.length - 2);
    const t = leg - i;
    const a = poses[i];
    const b = poses[i + 1];
    const k = smooth(t);

    // The car arrives from the edge of the map while the page opens.
    const arrive = 1 - (1 - Math.min(1, Math.max(0, (intro - 0.25) / 0.75))) ** 3;
    const u = mix(a.u, b.u, t) - (leg === 0 ? (1 - arrive) * (a.u - gate) : 0);
    const p = route.getPointAt(u);
    const d = route.getTangentAt(u);
    // Traffic keeps left.
    car.position.set(p.x + d.z * 1.9, 0.08, p.z - d.x * 1.9);
    car.rotation.y = -Math.atan2(d.z, d.x);
    if (lastU >= 0) {
      const run = ((u - lastU) * length) / (0.35 * 1.85);
      for (const w of wheels) w.rotation.z -= run;
      const speed = Math.min(1, Math.abs(u - lastU) * 160);
      body.rotation.z = mix(body.rotation.z, speed * 0.012, 0.2);
    }
    const next = route.getTangentAt(Math.min(1, u + 0.012));
    const bend = Math.atan2(next.z, next.x) - Math.atan2(d.z, d.x);
    for (const s of steering) s.rotation.y = -bend * 1.1;
    lastU = u;

    // In the hero the camera looks at the town, afterwards it stays with the car.
    const rest = route.getPointAt(a.u);
    const from = i === 0 ? rest : p;
    target.set(
      mix(from.x + a.ahead[0], p.x + b.ahead[0], k),
      mix(a.ahead[1], b.ahead[1], k),
      mix(from.z + a.ahead[2], p.z + b.ahead[2], k),
    );
    const pull = i === 0 ? 0 : Math.sin(t * Math.PI) * 26;
    const distance = mix(a.distance, b.distance, k) + pull + (1 - smooth(intro)) * 40;
    const turn = THREE.MathUtils.degToRad(mix(a.turn, b.turn, k) - pointer.x * 3);
    const rise = THREE.MathUtils.degToRad(mix(a.height, b.height, k) + pointer.y * 1.5);
    camera.position.set(
      target.x + Math.sin(turn) * Math.cos(rise) * distance,
      target.y + Math.sin(rise) * distance,
      target.z + Math.cos(turn) * Math.cos(rise) * distance,
    );
    camera.lookAt(target);
    camera.setViewOffset(
      width,
      heightPx,
      -mix(a.shift[0], b.shift[0], k) * width,
      -mix(a.shift[1], b.shift[1], k) * heightPx,
      width,
      heightPx,
    );
    camera.updateProjectionMatrix();
    const fog = scene.fog as THREE.Fog;
    fog.near = distance * 1.05;
    fog.far = distance * 2.3;

    // Morning to evening.
    const late = smooth(Math.min(1, Math.max(0, (leg - 2.2) / 1.8)));
    uniforms.uDusk.value = late;
    haze.copy(day).lerp(dusk, late);
    fog.color.copy(haze);
    sun.color.setHex(0xfff3e0).lerp(new THREE.Color(0xffc588), late);
    sun.intensity = mix(1.85, 1.9, late);
    sky.intensity = mix(1.72, 1.45, late);
  }

  let frame = 0;
  let visible = true;
  let then = 0;
  let ready = false;

  function tick(now: number) {
    frame = visible ? requestAnimationFrame(tick) : 0;
    const dt = Math.min(0.05, (now - then) / 1000 || 0.016);
    then = now;
    const follow = 1 - Math.exp(-dt * 7);
    if (intro < 1) {
      intro = Math.min(1, intro + dt / 2.6);
      uniforms.uGrow.value = intro;
      sun.shadow.intensity = smooth(Math.max(0, (intro - 0.5) * 2));
      drawRoute(smooth(Math.min(1, intro * 1.5)));
      dirty = true;
    }
    if (Math.abs(progress - shown) > 0.00002) {
      shown += (progress - shown) * follow;
      dirty = true;
    }
    if (Math.abs(pointer.toX - pointer.x) + Math.abs(pointer.toY - pointer.y) > 0.002) {
      pointer.x += (pointer.toX - pointer.x) * follow * 0.5;
      pointer.y += (pointer.toY - pointer.y) * follow * 0.5;
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    pose();
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      options.onReady?.();
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas.parentElement!);
  resize();
  drawRoute(options.still ? 1 : 0);
  // Buildings are full height in the shadow map, so it can be drawn right away.
  renderer.shadowMap.needsUpdate = true;
  frame = requestAnimationFrame(tick);

  return {
    setProgress(p) {
      progress = p;
      // A jump to another part of the page is not driven, the car is just there.
      if (options.still || Math.abs(p - shown) > 0.3) {
        shown = p;
        lastU = -1;
        dirty = true;
      }
    },
    setVisible(next) {
      if (next === visible) return;
      visible = next;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    },
    setPointer(x, y) {
      pointer.toX = x;
      pointer.toY = y;
    },
    dispose() {
      visible = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((node) => {
        const mesh = node as THREE.Mesh;
        mesh.geometry?.dispose();
        for (const m of [mesh.material ?? []].flat() as THREE.MeshStandardMaterial[]) {
          m.map?.dispose();
          m.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
