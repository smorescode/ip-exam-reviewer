import { getTopicColor } from "../../lib/reviewer/session";

export function Card({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/50 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{sub}</p>
    </div>
  );
}

export function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-white/4 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

export function ProgressRow({
  label,
  value,
  meta,
}: {
  label: string;
  value: number;
  meta: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-slate-200">{label}</span>
        <span className="text-slate-400">{meta}</span>
      </div>
      <div className="h-3 rounded-full bg-white/8">
        <div className={`h-3 rounded-full ${getTopicColor(value)}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function ActionButton({
  label,
  description,
  onClick,
}: {
  label: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      className="rounded-[1.4rem] border border-white/10 bg-white/4 p-4 text-left transition hover:bg-cyan-300 hover:text-slate-950"
      onClick={onClick}
      type="button"
    >
      <p className="text-base font-semibold">{label}</p>
      <p className="mt-2 text-sm opacity-80">{description}</p>
    </button>
  );
}

export function TimelineItem({ step, text }: { step: string; text: string }) {
  return (
    <div className="flex gap-4 border-b border-white/8 py-4 last:border-b-0">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-300 text-sm font-bold text-slate-950">
        {step}
      </div>
      <p className="text-sm leading-7 text-slate-200">{text}</p>
    </div>
  );
}

export function InsightBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.3rem] border border-white/10 bg-white/4 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-base font-medium text-white">{value}</p>
    </div>
  );
}

export function TopicPanel({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="rounded-[1.3rem] border border-white/10 bg-white/4 p-4">
      <h3 className="text-sm uppercase tracking-[0.18em] text-cyan-200">{heading}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-200">{body}</p>
    </div>
  );
}
