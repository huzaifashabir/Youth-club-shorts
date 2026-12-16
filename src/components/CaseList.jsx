/** One numbered line per case. A leading amount ("7,000 ka rashan...") is shown in bold. */
export default function CaseList({ cases }) {
  if (!cases.length) return null;
  return (
    <ol className="cases">
      {cases.map((c, i) => (
        <li key={i} dir="auto">
          {c.lead ? (<><strong>{c.lead}</strong>{c.text.slice(c.lead.length)}</>) : c.text}
        </li>
      ))}
    </ol>
  );
}
