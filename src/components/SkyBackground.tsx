// Светлый «финансовый рассвет»: мягкое небо, парящие монеты и растущий график.
// Чистый CSS/SVG, без скриптов.

const COINS: Array<{
  top: string;
  left?: string;
  right?: string;
  size: number;
  gold?: boolean;
  delay: number;
}> = [
  { top: "16%", right: "12%", size: 72, gold: true, delay: 0 },
  { top: "34%", right: "22%", size: 44, delay: -3 },
  { top: "10%", right: "30%", size: 32, delay: -6 },
  { top: "58%", left: "6%", size: 52, delay: -2 },
  { top: "74%", left: "16%", size: 34, gold: true, delay: -5 },
  { top: "22%", left: "9%", size: 38, delay: -7 },
];

export default function SkyBackground({ decor = true }: { decor?: boolean }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Небо */}
      <div className="absolute inset-0 bg-[linear-gradient(170deg,#eaf3fc_0%,#f4f8fd_45%,#e7f0fa_100%)]" />

      {/* Мягкое сияние */}
      <div className="absolute -top-40 right-[-10%] w-[42rem] h-[42rem] rounded-full bg-sky-300/30 blur-[120px] animate-drift" />
      <div
        className="absolute top-1/2 -left-48 w-[38rem] h-[38rem] rounded-full bg-blue-300/25 blur-[120px] animate-drift"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute -bottom-40 right-1/4 w-[36rem] h-[36rem] rounded-full bg-amber-200/30 blur-[120px] animate-drift"
        style={{ animationDelay: "-15s" }}
      />

      {decor && (
        <>
          {/* Растущий график */}
          <svg
            className="absolute bottom-0 left-0 w-full h-[45%] opacity-70"
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <path
              d="M0,360 L150,330 L300,345 L450,290 L600,305 L750,240 L900,255 L1050,170 L1200,120 L1200,400 L0,400 Z"
              fill="url(#lineFill)"
            />
            <path
              d="M0,360 L150,330 L300,345 L450,290 L600,305 L750,240 L900,255 L1050,170 L1200,120"
              fill="none"
              stroke="url(#lineStroke)"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-draw"
            />
          </svg>

          {/* Полупрозрачные столбики роста */}
          <div className="absolute bottom-0 right-[6%] flex items-end gap-3 h-[34%]">
            {[38, 52, 47, 66, 60, 82, 100].map((h, i) => (
              <div
                key={i}
                className="w-7 sm:w-9 rounded-t-lg bg-gradient-to-t from-sky-400/25 to-sky-300/50 animate-grow-bar"
                style={{ height: `${h}%`, animationDelay: `${0.15 * i}s` }}
              />
            ))}
          </div>

          {/* Парящие монеты */}
          {COINS.map((c, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                top: c.top,
                left: c.left,
                right: c.right,
                animationDelay: `${c.delay}s`,
              }}
            >
              <div
                className={`coin ${c.gold ? "coin-gold" : ""}`}
                style={{ width: c.size, height: c.size, fontSize: c.size * 0.42 }}
              >
                zł
              </div>
            </div>
          ))}
        </>
      )}

      {/* Лёгкая дымка снизу */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-white/70 to-transparent" />
    </div>
  );
}
