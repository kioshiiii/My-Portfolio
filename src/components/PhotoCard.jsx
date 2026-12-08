export default function PhotoCard({ src, caption }) {
  return (
    <figure className="m-0 max-w-[320px] border border-line bg-surface p-3 pb-[10px] shadow-[0_24px_50px_-24px_rgba(15,23,42,.25)]">
      <img
        className="block aspect-[294/368] w-full rounded-[14px] bg-slate-100 object-cover"
        src={src}
        alt={caption}
      />
      <figcaption className="pt-3 text-center font-mono text-xs uppercase tracking-[.18em] text-muted">{caption}</figcaption>
    </figure>
  );
}
