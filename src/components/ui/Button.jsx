export default function Button({ href = "#", variant = "primary", size, download, children }) {
  const variantClasses = variant === "outline"
    ? "border border-slate-300 bg-surface text-ink hover:border-ink"
    : "bg-blue text-white hover:brightness-90";
  const sizeClasses = size === "sm"
    ? "h-8 rounded-lg px-4 font-mono text-xs font-semibold"
    : "h-[46px] rounded-[10px] px-6 text-[15px] font-medium";
  const cls = `inline-flex cursor-pointer items-center justify-center transition-[background-color,border-color] duration-150 ${sizeClasses} ${variantClasses}`;

  return (
    <a href={href} className={cls} download={download}>
      {children}
    </a>
  );
}
