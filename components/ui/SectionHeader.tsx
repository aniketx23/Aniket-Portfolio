'use client';

import { Reveal } from './Reveal';

/**
 * Section masthead: a mono index + label eyebrow, then the headline in the
 * display serif. The index is real ordering, not decoration.
 */
export default function SectionHeader({
  index,
  label,
  title,
  className = '',
  align = 'left',
}: {
  index: string;
  label: string;
  title: string;
  className?: string;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  return (
    <Reveal className={`${className} ${centered ? 'mx-auto max-w-2xl text-center' : ''}`}>
      <div className={`eyebrow mb-5 ${centered ? 'justify-center' : ''}`}>
        <span className="idx">{index}</span>
        <span>{label}</span>
        {!centered && <span className="eb-rule" aria-hidden />}
      </div>
      <h2 className={`display h2 ${centered ? '' : 'max-w-[20ch]'}`}>{title}</h2>
    </Reveal>
  );
}
