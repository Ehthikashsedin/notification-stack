const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'success', message: 'Task completed successfully.', user: { name: 'Siva Sakthii' }, isImportant: false },
  { id: 2, type: 'error', message: 'Payment pending.', user: { name: 'Sandhya', avatarUrl: '/src/assets/download.jpeg' }, isImportant: true },
  { id: 3, type: 'info', message: 'New task assigned.', user: { name: 'Vishnu', avatarUrl: '/src/assets/pngtree-user-profile-avatar-png-image_10211467.png' }, isImportant: true },
  { id: 4, type: 'info', message: 'Tomorrow is Sedin\'s birthday', user: { name: 'Calander App' }, isImportant: false },
  { id: 5, type: 'success', message: 'Welcome to the Team Ehthikash!', user: { name: 'Teams', avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=bot2' }, isImportant: true },
];

export function fetchNotifications(query) {
  return new Promise((resolve) => {
    // Random delay between 300ms and 1200ms
    const delay = Math.floor(Math.random() * (1200 - 300 + 1)) + 300;

    setTimeout(() => {
      if (!query || query.trim() === '') {
        resolve(MOCK_NOTIFICATIONS);
        return;
      }

      const lowerQuery = query.toLowerCase();
      const filtered = MOCK_NOTIFICATIONS.filter(notif => {
        return notif.message.toLowerCase().includes(lowerQuery) ||
          (notif.user && notif.user.name.toLowerCase().includes(lowerQuery)) ||
          notif.type.toLowerCase().includes(lowerQuery);
      });

      resolve(filtered);
    }, delay);
  });
}
