const marqueeItems = [
  "Brand identity",
  "UI/UX design",
  "Web & app development",
  "Photography",
  "Videography",
  "Motion design",
  "Talent development",
  "Creative direction",
];
export default function Marquee({ dark = true }) {
  let items = [...marqueeItems, ...marqueeItems];
  return (
    <div className={`marquee ${dark ? "" : "marquee--light"}`} aria-hidden="true">
      <div className="marquee__inner">
        {items.map((label, index) => (
          <span key={index} className="marquee__item">
            <span className="marquee__dot" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
