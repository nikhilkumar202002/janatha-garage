

/* ---------- About ---------- */
const Photo = ({ src, alt, className = '', children }) => (
  <div className={`relative overflow-hidden rounded-3xl ${className}`}>
    <img src={src} alt={alt} width="1500" height="1000" loading="lazy" className="absolute inset-0 size-full object-cover" />
    {children}
  </div>
)

export default Photo
