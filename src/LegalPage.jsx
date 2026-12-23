import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";
import policies from "./legal-texts.js";

function inline(text) {
  return text.split(/(\[[^\]]+\]\((?:\/legal\/|mailto:)[^)]+\))/).map((item, index) => {
    const link = item.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <a key={index} href={link[2]}>{link[1]}</a> : item;
  });
}

export function LegalPage({ policy }) {
  const [title, ...blocks] = policies[policy].trim().split(/\r?\n\s*\r?\n/);
  return <div className={`hp ${FontClasses.geist}`}>
    <Layout.Header page="legal" />
    <main id="content" className="hp-main">
      <article className="hp-legal">
        <h1 className="hp-h1">{title.replace(/^# /, "")}</h1>
        {blocks.map((block, index) => {
          if (block.startsWith("## ")) return <h2 key={index}>{block.slice(3)}</h2>;
          if (block.startsWith("- ")) return <ul key={index}>{block.split(/\r?\n- /).map((line, i) => <li key={i}>{inline(line.replace(/^- /, ""))}</li>)}</ul>;
          return <p key={index}>{inline(block)}</p>;
        })}
      </article>
      <Layout.Footer page="legal" />
    </main>
  </div>;
}
