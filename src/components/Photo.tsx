import { PHOTOS, srcSet, type PhotoKey } from '../data/photos';

type Props = { k: PhotoKey; sizes?: string; className?: string; eager?: boolean; style?: React.CSSProperties; alt?: string };

export function Photo({ k, sizes = '100vw', className, eager, style, alt }: Props) {
  const p = PHOTOS[k];
  return (
    <img
      className={className}
      src={p.s}
      srcSet={srcSet(p)}
      sizes={sizes}
      alt={alt ?? p.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ backgroundColor: p.tone, ...style }}
      draggable={false}
    />
  );
}
