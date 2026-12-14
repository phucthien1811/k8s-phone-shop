// Hình minh họa điện thoại vẽ bằng SVG (không dùng ảnh có bản quyền)
export default function PhoneImage({ color = '#1677ff', brand = '', height = 180 }) {
  const id = `${color.replace('#', '')}${height}`;
  return (
    <svg viewBox="0 0 160 220" height={height} width="100%" role="img" aria-label={`Điện thoại ${brand}`}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="1" />
          <stop offset="0.55" stopColor={color} stopOpacity="0.72" />
          <stop offset="1" stopColor={color} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`h${id}`} cx="0.5" cy="1" r="0.6">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="208" rx="52" ry="8" fill={`url(#h${id})`} />
      {/* thân máy */}
      <rect x="36" y="10" width="88" height="192" rx="18" fill="#1b1f27" />
      <rect x="39" y="13" width="82" height="186" rx="15.5" fill={`url(#s${id})`} />
      <rect x="39" y="13" width="82" height="186" rx="15.5" fill={`url(#g${id})`} />
      {/* cụm camera */}
      <rect x="46" y="21" width="40" height="44" rx="11" fill="#000" fillOpacity="0.28" />
      <circle cx="57" cy="33" r="7" fill="#11141a" /><circle cx="57" cy="33" r="3" fill="#3a4a66" />
      <circle cx="75" cy="33" r="7" fill="#11141a" /><circle cx="75" cy="33" r="3" fill="#3a4a66" />
      <circle cx="57" cy="53" r="7" fill="#11141a" /><circle cx="57" cy="53" r="3" fill="#3a4a66" />
      <circle cx="75" cy="53" r="2.6" fill="#f4f0d8" />
      {/* nút cạnh */}
      <rect x="124" y="58" width="2.5" height="26" rx="1.2" fill="#1b1f27" />
      <text x="80" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="sans-serif" fill="#fff" fillOpacity="0.75" letterSpacing="1">{brand.toUpperCase()}</text>
    </svg>
  );
}
