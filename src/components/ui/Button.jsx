export default function Button({ href = "#", variant = "primary", size, download, children }) {
  const cls = ["btn", `btn-${variant}`, size ? `btn-${size}` : ""].join(" ").trim();
  return (
    <a href={href} className={cls} download={download}>
      {children}
    </a>
  );
}
