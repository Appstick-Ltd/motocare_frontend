"use client";

import React from "react";

export function GooglePlayButton({
  className = "",
  onClick,
  href = "https://play.google.com/store/apps/details?id=com.appstick.motocare.motocare",
}: {
  className?: string;
  onClick?: () => void;
  href?: string;
}) {
  const content = (
    <>
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 group-hover:scale-105 transition-transform duration-150"
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#4285F4"
          d="M48.7 18.5c-4.8 5.2-7.7 13-7.7 23v429c0 10 2.9 17.8 7.7 23l2.4 2.4L275 272v-5.8L51.1 16.1l-2.4 2.4z"
        />
        <path
          fill="#FFBA00"
          d="M350.8 347.8l-75.8-75.8V266l75.8-75.8 1.8 1 89.8 51.1c25.7 14.6 25.7 38.5 0 53.1l-89.8 51.1-1.8 1.4z"
        />
        <path
          fill="#00E676"
          d="M275 266.2L51.1 490.1c8.4 8.9 22.3 9.9 37.9 1.1l263.6-149.8-77.6-75.2z"
        />
        <path
          fill="#FF3D00"
          d="M275 266.2l77.6-75.2L89 41.2c-15.6-8.9-29.5-7.8-37.9 1.1L275 266.2z"
        />
      </svg>
      <div className="text-left flex flex-col justify-center leading-none">
        <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">GET IT ON</span>
        <span className="text-sm sm:text-base font-bold text-white tracking-tight mt-1">Google Play</span>
      </div>
    </>
  );

  const classes = `inline-flex items-center gap-3.5 px-5 py-2.5 sm:py-3 rounded-2xl bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-orange-500/60 shadow-xl hover:shadow-orange-500/20 active:scale-[0.98] transition-all duration-150 group cursor-pointer ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
        aria-label="Get it on Google Play"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      type="button"
      className={classes}
      aria-label="Get it on Google Play"
    >
      {content}
    </button>
  );
}

export function AppStoreButton({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`inline-flex items-center gap-3.5 px-5 py-2.5 sm:py-3 rounded-2xl bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-orange-500/60 shadow-xl hover:shadow-orange-500/20 active:scale-[0.98] transition-all duration-150 group cursor-pointer ${className}`}
      aria-label="Download on the App Store"
    >
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8 fill-white shrink-0 group-hover:scale-105 transition-transform duration-150"
        viewBox="0 0 384 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <div className="text-left flex flex-col justify-center leading-none">
        <span className="text-[10px] text-slate-400 font-medium tracking-wide">Download on the</span>
        <span className="text-sm sm:text-base font-bold text-white tracking-tight mt-1">App Store</span>
      </div>
    </button>
  );
}
