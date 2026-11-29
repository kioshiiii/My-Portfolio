import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";

const Str = ({ children }) => <span className="tok-str">"{children}"</span>;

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
    <div className="code-card">
      <div className="code-bar">
        <span className="dot dot-blue" />
        <span className="dot dot-teal" />
        <span className="dot dot-grey" />
        <span className="code-file">about.ts</span>
      </div>
      <pre className="code-body">
        <code>
          <span className="tok-key">const</span> developer = {"{"}
          {"\n  "}name: <Str>{PROFILE.name}</Str>,
          {"\n  "}role: <Str>{PROFILE.role}</Str>,
          {"\n  "}based: <Str>{PROFILE.based}</Str>,
          {"\n  "}stack: [<StrList items={PROFILE.stack} />],
          {"\n  "}openTo: [<StrList items={PROFILE.openTo} />],
          {"\n"}
          {"};"}{" "}
          <span className="cursor" style={{ opacity: cursorOn ? 1 : 0 }} />
        </code>
      </pre>
    </div>
  );
}
