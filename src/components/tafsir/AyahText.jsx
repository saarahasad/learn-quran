import { splitAyahText } from "../../utils/quranCite.js";

export default function AyahText({ text, scope, citeRef }) {
  const parts = splitAyahText(text, scope, citeRef);
  if (!parts.some((part) => part.type === "ayah")) return text ?? null;

  return parts.map((part, index) => {
    if (part.type === "text") {
      return part.text ? <span key={index}>{part.text}</span> : null;
    }
    return (
      <span key={index} className="tf-ayah-card">
        {part.verses.map((verse) => (
          <span key={verse.key} className="tf-ayah-card-ar" dir="rtl" lang="ar">
            {verse.ar}
            <span className="tf-ayah-n">{verse.n}</span>
          </span>
        ))}
        <span className="tf-ayah-card-en">{`{${part.en}}`}</span>
        {part.ref && <cite className="tf-ayah-card-ref">{part.ref}</cite>}
      </span>
    );
  });
}
