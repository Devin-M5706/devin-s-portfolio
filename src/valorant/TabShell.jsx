export default function TabShell({ kicker, title, children }) {
  return (
    <div className="h-full overflow-y-auto val-scroll val-hatch">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 md:py-14">
        <header className="mb-8 md:mb-10 anim-slide-in">
          <p className="val-kicker mb-2">// {kicker}</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-wide leading-none">
            {title}
          </h1>
          <div className="mt-4 flex items-center gap-2">
            <span className="val-tick" />
            <span className="h-px flex-1 bg-[var(--val-line)]" />
            <span className="val-tick-off" />
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
