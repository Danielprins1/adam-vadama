import { LOGO_PATHS, LOGO_VIEWBOX } from '../assets/logo';

type Props = { size?: number; markOnly?: boolean; color?: string; title?: string; className?: string };

/** Vector trace of the original JNF logo. markOnly crops to the leaves + ground line. */
export function Logo({ size = 64, markOnly = false, color = 'var(--brand)', title = 'JNF', className }: Props) {
  const vb = markOnly ? '120 118 260 418' : `0 0 ${LOGO_VIEWBOX.w} ${LOGO_VIEWBOX.h}`;
  const keys = markOnly
    ? (['drop', 'leafUL', 'leafUR', 'leafLL', 'leafLR', 'ground'] as const)
    : (Object.keys(LOGO_PATHS) as (keyof typeof LOGO_PATHS)[]);
  const [, , w, h] = vb.split(' ').map(Number);
  return (
    <svg className={className} viewBox={vb} width={(size * w) / h} height={size} role="img" aria-label={title} fill={color}>
      {keys.map((k) => <path key={k} d={LOGO_PATHS[k]} />)}
    </svg>
  );
}
