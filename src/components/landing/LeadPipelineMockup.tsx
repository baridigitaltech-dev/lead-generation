const steps = ["Traffic", "Landing page", "Lead", "Qualification", "Booked call"];

export function LeadPipelineMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-4 top-8 h-28 w-28 rounded-full bg-[#EA580C]/30 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[20px] border border-white/15 bg-white/[0.05] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]">Illustrative journey</p>
        <ol className="relative mt-4 space-y-2" aria-label="From traffic to a booked call">
          <span className="lead-flow pointer-events-none absolute bottom-3 left-[1.05rem] top-3 w-px bg-[#EA580C]/70" aria-hidden="true" />
          {steps.map((step, index) => (
            <li key={step} className="relative flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5">
              <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-[11px] font-semibold text-white">
                {index + 1}
              </span>
              <span className="text-sm font-semibold text-white">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-[16px] border border-[#FED7AA] bg-white p-3 text-[#381C0C]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">Pipeline</p>
            <span className="text-[10px] font-medium text-[#9A3412]">Illustrative</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["New", "Qualified", "Booked"].map((column) => (
              <div key={column} className="rounded-xl bg-[#FFF7ED] px-2 py-2">
                <p className="text-[10px] font-semibold text-[#9A3412]">{column}</p>
                <span className="mt-2 block h-2 rounded-full bg-[#EA580C]/70" />
                <span className="mt-1.5 block h-2 w-8 rounded-full bg-[#381C0C]/15" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative workflow. Not a client result and not a performance figure.
      </figcaption>
    </figure>
  );
}
