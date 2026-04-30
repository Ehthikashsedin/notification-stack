export function Alert({ type, message }) {
  return <div className={`alert alert-${type}`}>{message}</div>;
}
