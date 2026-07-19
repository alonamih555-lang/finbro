// Сцена как на референсе: светло-голубой фон, стопки серебристых монет
// и большой растущий график с бегущим по линии огоньком. CSS + SVG (SMIL).

const CHART_PATH =
  "M0,430 C150,410 220,440 350,380 C480,320 520,360 650,300 C780,240 850,270 980,190 C1080,130 1140,120 1200,90";

const STACKS: Array<{ coins: number; left: string; delay: number }> = [
  { coins: 4, left: "6%", delay: 0 },
  { coins: 7, left: "13%", delay: -2 },
  { coins: 10, left: "21%", delay: -4 },
];

function CoinStack({ coins, delay }: { coins: number; delay: number }) {
  return (
    <div
      className="relative animate-bob overflow-hidden pb-1"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex flex-col-reverse items-center">
        {Array.from({ length: coins }).map((_, i) => (
          <div
            key={i}
            className="w-16 h-5 -mb-2 rounded-[50%] border border-white/80"
            style={{
              background:
                i === coins - 1
                  ? "radial-gradient(ellipse at 40% 30%, #ffffff 0%, #e9eef5 40%, #b9c6d8 100%)"
                  : "linear-gradient(180deg, #dde5ef 0%, #b3c1d4 55%, #94a7c0 100%)",
              boxShadow: "0 2px 6px rgba(51, 65, 85, 0.25)",
            }}
          />
        ))}
      </div>
      {/* Пробегающий блик */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-shine" />
      </div>
    </div>
  );
}

export default function SkyBackground({ decor = true }: { decor?: boolean }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Небо */}
      <div className="absolute inset-0 bg-[linear-gradient(165deg,#e3eefb_0%,#f3f8fd_40%,#dcebf9_100%)]" />

      {/* Мягкое свечение */}
      <div className="absolute -top-40 right-[-10%] w-[42rem] h-[42rem] rounded-full bg-sky-300/35 blur-[120px] animate-drift" />
      <div
        className="absolute top-1/2 -left-48 w-[38rem] h-[38rem] rounded-full bg-blue-300/30 blur-[120px] animate-drift"
        style={{ animationDelay: "-8s" }}
      />

      {decor && (
        <>
          {/* Столбики роста (как на референсе) */}
          <div className="absolute bottom-0 inset-x-0 flex items-end justify-end gap-4 h-[42%] pr-[4%] opacity-80">
            {[30, 42, 38, 55, 50, 68, 62, 84, 100].map((h, i) => (
              <div
                key={i}
                className="w-10 sm:w-14 rounded-t-xl bg-gradient-to-t from-sky-400/20 via-sky-300/40 to-sky-200/60 border-t border-x border-white/50 animate-grow-bar"
                style={{ height: `${h}%`, animationDelay: `${0.12 * i}s` }}
              />
            ))}
          </div>

          {/* График с бегущим огоньком */}
          <svg
            className="absolute bottom-0 left-0 w-full h-[52%]"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7db4f7" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <filter id="softGlow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>

            <path d={`${CHART_PATH} L1200,500 L0,500 Z`} fill="url(#areaFill)" />

            <path
              d={CHART_PATH}
              fill="none"
              stroke="url(#lineStroke)"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-draw"
            />

            {/* Огонёк: мягкое свечение + яркое ядро */}
            <circle r="13" fill="#38bdf8" filter="url(#softGlow)" className="animate-pulse-glow">
              <animateMotion dur="4.5s" repeatCount="indefinite" path={CHART_PATH} />
            </circle>
            <circle r="5" fill="#ffffff" stroke="#60a5fa" strokeWidth="2">
              <animateMotion dur="4.5s" repeatCount="indefinite" path={CHART_PATH} />
            </circle>
            {/* Второй огонёк, идёт следом */}
            <circle r="3" fill="#bfdbfe" opacity="0.9">
              <animateMotion dur="4.5s" begin="-1.2s" repeatCount="indefinite" path={CHART_PATH} />
            </circle>
          </svg>

          {/* Стопки монет */}
          <div className="hidden sm:block">
            {STACKS.map((s, i) => (
              <div
                key={i}
                className="absolute bottom-[4%]"
                style={{ left: s.left }}
              >
                <CoinStack coins={s.coins} delay={s.delay} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Дымка для читаемости текста */}
      <div className="absolute inset-x-0 top-[18%] h-[38%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75)_0%,transparent_70%)]" />
    </div>
  );
}
