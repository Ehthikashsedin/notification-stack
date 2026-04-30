import { Avatar } from './Avatar';


export function UserDetails({ user }) {
  if (!user) return null;
  return (
    <div className="user-details">
      <Avatar url={user.avatarUrl} name={user.name} />
      <span className="user-name">{user.name}</span>
    </div>
  );
}
