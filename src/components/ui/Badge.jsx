export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-[5px] pl-[10px] pr-3 font-mono text-xs text-muted">
      <span className="relative h-[10px] w-[10px] rounded-full bg-teal shadow-[0_0_0_3px_#ccfbf1] after:absolute after:-inset-1 after:rounded-full after:border-[1.5px] after:border-teal after:content-[''] after:motion-reduce:animate-none after:animate-badge-live" />
      {children}
    </span>
  );
}
