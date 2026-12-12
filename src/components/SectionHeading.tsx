import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  sub?: string;
  /** "dark" = for dark backgrounds (light text), "light" = for light backgrounds */
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = 'dark',
  align = 'left',
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center' : 'text-left';
  return (
    <Reveal className={alignCls}>
      <p className={`eyebrow ${tone === 'dark' ? 'text-champagne' : 'text-crimson'}`}>{eyebrow}</p>
      <h2
        className={`display-lg mt-4 text-balance ${tone === 'dark' ? 'text-ivory' : 'text-charcoal'}`}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          } ${tone === 'dark' ? 'text-ivory/70' : 'text-charcoal/70'}`}
        >
          {sub}
        </p>
      ) : null}
    </Reveal>
  );
}
