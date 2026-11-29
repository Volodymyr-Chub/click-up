import { useMemo, useState } from 'react';
import {
  LuAtSign,
  LuCheckCheck,
  LuCircleCheck,
  LuInbox,
  LuMessageSquare,
  LuUserPlus,
} from 'react-icons/lu';
import './Inbox.css';

const notificationKey = 'click-up-inbox-notifications';

const initialNotifications = [];

function readNotifications() {
  try {
    localStorage.removeItem(notificationKey);
  } catch (error) {
    // Keep the inbox empty if browser storage is unavailable.
  }
  return initialNotifications;
}

function InboxPage({ language }) {
  const [notifications, setNotifications] = useState(readNotifications);
  const [filter, setFilter] = useState('all');

  const translations = {
    English: {
      title: 'Inbox',
      description: 'Stay up to date with tasks and conversations.',
      all: 'All',
      unread: 'Unread',
      mentions: 'Mentions',
      markAll: 'Mark all as read',
      empty: 'You are all caught up',
    },
    Українська: {
      title: 'Вхідні',
      description: 'Будьте в курсі завдань і розмов.',
      all: 'Усі',
      unread: 'Непрочитані',
      mentions: 'Згадки',
      markAll: 'Позначити все прочитаним',
      empty: 'Нових повідомлень немає',
    },
    Русский: {
      title: 'Входящие',
      description: 'Будьте в курсе задач и разговоров.',
      all: 'Все',
      unread: 'Непрочитанные',
      mentions: 'Упоминания',
      markAll: 'Отметить все как прочитанное',
      empty: 'Новых сообщений нет',
    },
  };
  const t = translations[language] || translations.English;

  const visibleNotifications = useMemo(() => {
    if (filter === 'unread') {
      return notifications.filter((notification) => notification.unread);
    }
    if (filter === 'mentions') {
      return notifications.filter((notification) => notification.type === 'mention');
    }
    return notifications;
  }, [filter, notifications]);

  function saveNotifications(nextNotifications) {
    setNotifications(nextNotifications);
    try {
      localStorage.setItem(notificationKey, JSON.stringify(nextNotifications));
    } catch (error) {
      // Keep the inbox usable if browser storage is unavailable.
    }
  }

  function markAsRead(id) {
    saveNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, unread: false } : notification
      )
    );
  }

  function markAllAsRead() {
    saveNotifications(
      notifications.map((notification) => ({ ...notification, unread: false }))
    );
  }

  function getIcon(notification) {
    if (notification.type === 'mention') {
      return <LuAtSign />;
    }
    if (notification.type === 'comment') {
      return <LuMessageSquare />;
    }
    if (notification.type === 'member') {
      return <LuUserPlus />;
    }
    if (notification.type === 'completed') {
      return <LuCircleCheck />;
    }
    return <LuCheckCheck />;
  }

  return (
    <section className="inbox-page">
      <header className="inbox-header">
        <div>
          <p className="inbox-eyebrow">ACTIVITY</p>
          <h1>{t.title}</h1>
          <p className="inbox-description">{t.description}</p>
        </div>
        <button
          className="inbox-mark-all"
          type="button"
          onClick={markAllAsRead}
        >
          <LuCheckCheck aria-hidden="true" />
          {t.markAll}
        </button>
      </header>

      <div className="inbox-toolbar" role="tablist" aria-label={t.title}>
        {[
          ['all', t.all],
          ['unread', t.unread],
          ['mentions', t.mentions],
        ].map(([value, label]) => (
          <button
            key={value}
            className={`inbox-filter${filter === value ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="inbox-list">
        {visibleNotifications.length > 0 ? (
          visibleNotifications.map((notification) => (
            <button
              className={`inbox-item${notification.unread ? ' is-unread' : ''}`}
              key={notification.id}
              type="button"
              onClick={() => markAsRead(notification.id)}
            >
              <span className={`inbox-item-icon inbox-item-icon-${notification.type}`} aria-hidden="true">
                {getIcon(notification)}
              </span>
              <span className="inbox-item-content">
                <strong>{notification.title}</strong>
                <span>{notification.description}</span>
              </span>
              <span className="inbox-item-meta">
                {notification.unread && <span className="inbox-unread-dot" aria-label="Unread" />}
                <span>{notification.time}</span>
              </span>
            </button>
          ))
        ) : (
          <div className="inbox-empty">
            <LuInbox aria-hidden="true" />
            <p>{t.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default InboxPage;
