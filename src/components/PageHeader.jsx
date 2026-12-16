export default function PageHeader({ eyebrow, title, text, tone = 'light', children }) {
  return (
    <header className={`pagehead pagehead--${tone}`}>
      <div className="container pagehead__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="pagehead__text">{text}</p>}
        {children}
      </div>
    </header>
  );
}
