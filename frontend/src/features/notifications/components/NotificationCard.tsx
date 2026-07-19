import type { Notification } from "../types/notification.types";

interface Props {
  notification: Notification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function NotificationCard({
  notification,
  onRead,
  onDelete,
}: Props) {
  return (
    <div
      className={`rounded-xl border p-5 shadow-sm ${
        notification.isRead
          ? "bg-white"
          : "bg-blue-50"
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">
            {notification.title}
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            {notification.message}
          </p>

          <p className="mt-3 text-xs text-gray-400">
            {new Date(
              notification.createdAt
            ).toLocaleString()}
          </p>
        </div>

        <div className="flex gap-2">
          {!notification.isRead && (
            <button
              onClick={() => onRead(notification.id)}
              className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
            >
              Read
            </button>
          )}

          <button
            onClick={() => onDelete(notification.id)}
            className="rounded bg-red-600 px-3 py-1 text-sm text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}