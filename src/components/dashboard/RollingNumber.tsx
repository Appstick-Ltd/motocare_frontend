/** A figure on the drums of an odometer; each one rolls to its digit on arrival. */
export function RollingNumber({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`font-heading flex gap-[0.07em] font-semibold leading-none ${className}`}>
      <span className="sr-only">{value}</span>
      {[...value].map((digit, i) => {
        if (!/\d/.test(digit)) {
          return (
            <span key={i} aria-hidden className="self-end">
              {digit}
            </span>
          );
        }
        const faces = Array.from({ length: Number(digit) + 1 }, (_, n) => n);
        return (
          <span
            key={i}
            aria-hidden
            className="block h-[1.26em] w-[0.72em] overflow-hidden rounded-[0.13em] bg-[linear-gradient(#0a1128,#34488a_50%,#0a1128)] text-white"
          >
            <span
              className="digit-roll block"
              style={{
                transform: `translateY(${(1 / faces.length - 1) * 100}%)`,
                animationDelay: `${0.15 + i * 0.08}s`,
              }}
            >
              {faces.map((n) => (
                <span key={n} className="block h-[1.26em] text-center leading-[1.26em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
