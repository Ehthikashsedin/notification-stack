import { Card } from './Card';
import { UserDetails } from './UserDetails';
import { Badge } from './Badge';
import { Alert } from './Alert';
import { Button } from './Button';

export function NotificationCard({ data }) {
  if (!data) return null;

  const { type, message, user, isImportant } = data;

  return (
    <Card>
      <div className="card-header">
        <UserDetails user={user} />
        {isImportant && <Badge label="Important" />}
      </div>
      <Alert type={type} message={message} />
      <div className="notification-actions">
        <Button>
          {type === 'error' ? 'Resolve Issue' : 'Dismiss'}
        </Button>
      </div>
    </Card>
  );
}
