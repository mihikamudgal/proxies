import proxiesMark from '../../assets/landing/proxies-mark.png';

export default function InternsLogo({ size = 24, className = '' }) {
  return (
    <img
      src={proxiesMark}
      alt=""
      width={Math.round(size * (165 / 233))}
      height={size}
      className={className}
      aria-hidden="true"
      decoding="async"
      style={{
        height: `${size}px`,
        width: 'auto',
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0
      }}
    />
  );
}
