export default function SectionHeading({ eyebrow, title, text, tone = 'light', align = 'start', as: Tag = 'h2', className = '', id }) {
  return (
    <div className={`sh sh--${tone} sh--${align} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className="sh__title">{title}</Tag>
      {text && <p className="sh__text">{text}</p>}
    </div>
  );
}
