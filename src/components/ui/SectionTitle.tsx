interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  center = false,
}: Props) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <span className="text-gold/60 text-xs font-body tracking-[0.3em] uppercase mb-3 block">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
        {title}{" "}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      <div className={`mt-4 h-px w-16 bg-gradient-to-r from-crimson to-gold ${center ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className="mt-4 text-white/50 font-body text-base max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
