import { useCallback, useEffect, useRef, useState } from 'react';

export default function ImageWithSkeleton({
  src,
  alt,
  wrapperClassName = '',
  imgClassName = '',
  skeletonTone = 'light',
  loading = 'lazy',
}) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);

  const isLoaded = loadedSrc === src;

  const markLoaded = useCallback(() => {
    setLoadedSrc(src);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const raf = window.requestAnimationFrame(() => setLoadedSrc(src));
      return () => window.cancelAnimationFrame(raf);
    }
    return undefined;
  }, [src]);

  const shimmerClass =
    skeletonTone === 'dark' ? 'skeleton-shimmer-dark' : 'skeleton-shimmer-light';

  return (
    <div
      className={`relative overflow-hidden ${wrapperClassName}`}
      aria-busy={!isLoaded}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${shimmerClass} transition-opacity duration-200 ease-[var(--ease-out)] ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={markLoaded}
        onError={markLoaded}
        className={`${imgClassName} transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        }`}
      />
    </div>
  );
}
