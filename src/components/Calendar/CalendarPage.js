import { useMemo, useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import './Calendar.css';

function CalendarPage({ language }) {
  const [displayDate, setDisplayDate] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), today.getDate());
  });

  const locale = language === 'Українська'
    ? 'uk-UA'
    : language === 'Русский'
      ? 'ru-RU'
      : 'en-US';

  const translations = {
    English: {
      eyebrow: 'PLANNING',
      description: 'Plan tasks and keep important dates in view.',
      today: 'Today',
      selected: 'Selected date',
      noEvents: 'No events scheduled.',
    },
    Українська: {
      eyebrow: 'ПЛАНУВАННЯ',
      description: 'Плануйте завдання та відстежуйте важливі дати.',
      today: 'Сьогодні',
      selected: 'Вибрана дата',
      noEvents: 'Подій немає.',
    },
    Русский: {
      eyebrow: 'ПЛАНИРОВАНИЕ',
      description: 'Планируйте задачи и отслеживайте важные даты.',
      today: 'Сегодня',
      selected: 'Выбранная дата',
      noEvents: 'Событий нет.',
    },
  };
  const t = translations[language] || translations.English;

  const calendarDays = useMemo(() => {
    const year = displayDate.getFullYear();
    const month = displayDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const gridStart = new Date(year, month, 1 - mondayOffset);

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      return date;
    });
  }, [displayDate]);

  const weekDays = language === 'English'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : language === 'Українська'
      ? ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']
      : ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const today = new Date();
  const monthLabel = displayDate.toLocaleDateString(locale, {
    month: 'long',
    year: 'numeric',
  });

  function sameDay(first, second) {
    return first.getFullYear() === second.getFullYear()
      && first.getMonth() === second.getMonth()
      && first.getDate() === second.getDate();
  }

  function moveMonth(offset) {
    setDisplayDate((current) =>
      new Date(current.getFullYear(), current.getMonth() + offset, 1)
    );
  }

  function goToToday() {
    const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    setDisplayDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(todayDate);
  }

  return (
    <section className="calendar-page">
      <header className="calendar-header">
        <div>
          <p className="calendar-eyebrow">{t.eyebrow}</p>
          <h1>{language === 'Українська' ? 'Календар' : language === 'Русский' ? 'Календарь' : 'Calendar'}</h1>
          <p className="calendar-description">{t.description}</p>
        </div>
      </header>

      <section className="calendar-layout" aria-label="Calendar">
        <div className="calendar-main">
          <div className="calendar-toolbar">
            <button className="calendar-today" type="button" onClick={goToToday}>
              {t.today}
            </button>
            <div className="calendar-month-navigation">
              <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)}>
                <LuChevronLeft aria-hidden="true" />
              </button>
              <h2>{monthLabel}</h2>
              <button type="button" aria-label="Next month" onClick={() => moveMonth(1)}>
                <LuChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="calendar-weekdays" aria-hidden="true">
            {weekDays.map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="calendar-grid">
            {calendarDays.map((date) => {
              const outsideMonth = date.getMonth() !== displayDate.getMonth();
              const isToday = sameDay(date, today);
              const isSelected = sameDay(date, selectedDate);

              return (
                <button
                  className={[
                    'calendar-day',
                    outsideMonth ? 'is-outside-month' : '',
                    isToday ? 'is-today' : '',
                    isSelected ? 'is-selected' : '',
                  ].filter(Boolean).join(' ')}
                  key={date.toISOString()}
                  type="button"
                  aria-label={date.toLocaleDateString(locale, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedDate(date);
                    if (outsideMonth) {
                      setDisplayDate(new Date(date.getFullYear(), date.getMonth(), 1));
                    }
                  }}
                >
                  <span>{date.getDate()}</span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="calendar-agenda">
          <p className="calendar-agenda-label">{t.selected}</p>
          <h2>
            {selectedDate.toLocaleDateString(locale, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </h2>
          <p className="calendar-empty-state">{t.noEvents}</p>
        </aside>
      </section>
    </section>
  );
}

export default CalendarPage;
