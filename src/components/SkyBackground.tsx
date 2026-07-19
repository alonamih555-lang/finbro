// Ночное небо: звёзды, полярное сияние и луна. Чистый CSS, без скриптов.

const STARS: Array<[number, number, number, number]> = [
  // [top %, left %, размер px, задержка мерцания s]
  [4, 8, 2, 0], [7, 22, 1, 1.2], [3, 37, 2, 2.1], [9, 51, 1, 0.4],
  [5, 64, 2, 1.8], [11, 78, 1, 2.6], [2, 91, 2, 0.9], [15, 5, 1, 1.5],
  [18, 30, 2, 0.2], [14, 45, 1, 2.9], [21, 60, 2, 1.1], [17, 84, 1, 0.6],
  [26, 12, 2, 2.4], [24, 40, 1, 0.8], [29, 70, 2, 1.9], [23, 95, 1, 3.1],
  [34, 25, 1, 0.3], [31, 55, 2, 2.2], [38, 82, 1, 1.4], [36, 7, 2, 2.8],
  [44, 18, 1, 0.7], [41, 48, 2, 1.6], [47, 66, 1, 2.5], [43, 88, 2, 0.1],
  [53, 33, 1, 1.3], [56, 58, 2, 2.7], [51, 74, 1, 0.5], [59, 10, 2, 1.7],
  [64, 42, 1, 2.3], [67, 27, 2, 0.9], [62, 80, 1, 3.0], [69, 93, 2, 1.0],
  [74, 15, 1, 2.0], [77, 50, 2, 0.4], [72, 63, 1, 1.8], [79, 85, 2, 2.6],
  [85, 8, 1, 1.1], [88, 36, 2, 0.6], [83, 57, 1, 2.4], [90, 76, 2, 1.5],
];

export default function SkyBackground({ moon = true }: { moon?: boolean }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Глубина неба */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#101034_0%,#060613_60%,#04040d_100%)]" />

      {/* Полярное сияние */}
      <div className="absolute -top-32 -left-24 w-[45rem] h-[45rem] rounded-full bg-emerald-500/12 blur-[130px] animate-drift" />
      <div
        className="absolute top-1/3 -right-40 w-[40rem] h-[40rem] rounded-full bg-violet-600/14 blur-[130px] animate-drift"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute -bottom-48 left-1/4 w-[38rem] h-[38rem] rounded-full bg-cyan-500/10 blur-[130px] animate-drift"
        style={{ animationDelay: "-15s" }}
      />

      {/* Звёзды */}
      {STARS.map(([top, left, size, delay], i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: `${top}%`,
            left: `${left}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
          }}
        />
      ))}

      {/* Луна */}
      {moon && (
        <div className="absolute top-[8%] right-[10%] animate-float">
          <div className="moon relative w-28 h-28 sm:w-36 sm:h-36" />
        </div>
      )}
    </div>
  );
}
