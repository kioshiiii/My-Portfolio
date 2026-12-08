import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";

const Str = ({ children }) => <span className="text-teal">"{children}"</span>;

const StrList = ({ items }) =>
  items.map((item, i) => (
    <span key={item}>
      <Str>{item}</Str>
      {i < items.length - 1 && ", "}
    </span>
  ));

export default function CodeCard() {
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_24px_60px_-20px_rgba(37,99,235,.25)]">
      <div className="flex items-center gap-2 border-b border-line bg-slate-100 px-5 py-[14px]">
        <span className="h-3 w-3 rounded-full bg-blue" />
        <span className="h-3 w-3 rounded-full bg-teal" />
        <span className="h-3 w-3 rounded-full bg-slate-200" />
        <span className="ml-4 font-mono text-xs text-muted">about.ts</span>
      </div>
      <pre className="whitespace-pre-wrap break-words px-6 max-[600px]:px-4 max-[600px]:text-xs pb-8 pt-7 font-mono text-[13.5px] leading-7">
        <code>
          <span className="text-blue">const</span> developer = {"{"}
          {"\n  "}name: <Str>{PROFILE.name}</Str>,
          {"\n  "}role: <Str>{PROFILE.role}</Str>,
          {"\n  "}based: <Str>{PROFILE.based}</Str>,
          {"\n  "}stack: [<StrList items={PROFILE.stack} />],
          {"\n  "}openTo: [<StrList items={PROFILE.openTo} />],
          {"\n"}
          {"};"}{" "}
          <span className="inline-block h-4 w-2 bg-blue align-middle" style={{ opacity: cursorOn ? 1 : 0 }} />
        </code>
      </pre>
    </div>
  );
}
