import { NotificationCard } from './NotificationCard';


export function NotificationList({ notifications }) {
  return (
    <div className="notification-list">
      {notifications.map((notif, index) => (
        <NotificationCard key={notif ? notif.id : `empty-${index}`} data={notif} />
      ))}
    </div>
  );
}
