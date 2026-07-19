import NotificationCard from "../components/NotificationCard";

import {
  useDeleteNotification,
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
  useNotifications,
} from "../hooks/useNotifications";

export default function NotificationPage() {
  const {
    data,
    isLoading,
    isError,
  } = useNotifications();

  const markRead = useMarkNotificationAsRead();

  const markAll = useMarkAllNotificationsAsRead();

  const deleteNotification =
    useDeleteNotification();

  if (isLoading) {
    return (
      <div className="p-6">
        Loading notifications...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6 text-red-500">
        Failed to load notifications.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Notifications
        </h1>

        <button
          onClick={() => markAll.mutate()}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Mark All Read
        </button>
      </div>

      <div className="space-y-4">
        {data.notifications.length === 0 ? (
          <div className="rounded border bg-white p-8 text-center">
            No notifications found.
          </div>
        ) : (
          data.notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onRead={(id) =>
                markRead.mutate(id)
              }
              onDelete={(id) =>
                deleteNotification.mutate(id)
              }
            />
          ))
        )}
      </div>
    </div>
  );
}