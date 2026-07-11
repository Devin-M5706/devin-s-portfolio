export default function TabShell({ kicker, title, num, children }) {
  return (
    <div className="h-full overflow-y-auto overflow-x-hidden val-scroll val-hatch">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 md:py-14">
        <header className="relative mb-8 md:mb-10 anim-slide-in">
          {num && <span aria-hidden className="val-watermark">{num}</span>}
          <p className="val-kicker mb-2">
            {num && <span className="text-[var(--val-gray)] mr-2">{num}</span>}// {kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl tracking-wide leading-none">
            {title}
          </h1>
          <div className="mt-4 flex items-center gap-2">
            <span className="val-tick" />
            <span aria-hidden className="w-4 h-[3px] bg-[var(--val-red)] -skew-x-[30deg]" />
            <span className="h-px flex-1 bg-[var(--val-line)]" />
            <span className="val-tick-off" />
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
