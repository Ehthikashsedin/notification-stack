export function Avatar({ url, name }) {
  if (!url) {
    const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : '?';
    return <div className="avatar-fallback">{initials}</div>;
  }
  return <img src={url} alt={name} className="avatar" />;
}
