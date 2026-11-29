import { useEffect, useRef, useState } from 'react';
import { LuCalendarDays, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import './DatePicker.css';

function dateFromIso(value) {
  if (!value) return null;
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDateInput(value) {
  return dateFromIso(value)?.toLocaleDateString('en-US') || '';
}

function parseDateInput(value) {
  const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return null;

  const [, monthValue, dayValue, yearValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function DatePicker({ value, onChange, min, max, label = 'Date of Birth', id }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draftValue, setDraftValue] = useState(() => formatDateInput(value));
  const maxDate = dateFromIso(max);
  const minDate = dateFromIso(min);
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const date = dateFromIso(value) || maxDate || new Date();
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const pickerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    function closeOnOutsideClick(event) {
      if (!pickerRef.current?.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, [isOpen]);

  useEffect(() => {
    if (value) {
      const date = dateFromIso(value);
      setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  }, [value]);

  const monthLabel = visibleMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const gridStart = new Date(firstDay);
  gridStart.setDate(firstDay.getDate() - firstDay.getDay());
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    return date;
  });
  const previousMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
  const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
  const minMonth = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  const maxMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);
  const minIso = min || '';
  const maxIso = max || '';

  useEffect(() => {
    setDraftValue(formatDateInput(value));
  }, [value]);

  function commitManualDate() {
    if (!draftValue.trim()) {
      onChange('');
      return;
    }

    const date = parseDateInput(draftValue);
    const isoDate = date ? toIsoDate(date) : '';
    if (isoDate && isoDate >= minIso && isoDate <= maxIso) {
      onChange(isoDate);
      setDraftValue(formatDateInput(isoDate));
    } else {
      onChange('');
    }
  }

  return (
    <div className="birth-date-picker" ref={pickerRef}>
      <div className="birth-date-trigger">
        <input
          className="birth-date-text-input"
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={10}
          placeholder="mm/dd/yyyy"
          aria-label={label}
          aria-required="true"
          value={draftValue}
          onChange={(event) => setDraftValue(event.target.value)}
          onBlur={commitManualDate}
        />
        <button
          className="birth-date-open-button"
          type="button"
          aria-label={`Open ${label.toLowerCase()} calendar`}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setIsOpen((open) => !open)}
        >
          <LuCalendarDays className="birth-date-trigger-icon" aria-hidden="true" />
        </button>
      </div>
      {isOpen && (
        <div className="birth-date-popover" role="dialog" aria-label={`Choose ${label.toLowerCase()}`}>
          <div className="birth-date-header">
            <button
              type="button"
              aria-label="Previous month"
              disabled={previousMonth < minMonth}
              onClick={() => setVisibleMonth(previousMonth)}
            ><LuChevronLeft aria-hidden="true" /></button>
            <strong>{monthLabel}</strong>
            <button
              type="button"
              aria-label="Next month"
              disabled={nextMonth > maxMonth}
              onClick={() => setVisibleMonth(nextMonth)}
            ><LuChevronRight aria-hidden="true" /></button>
          </div>
          <div className="birth-date-grid" role="grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((weekday) => (
              <span className="birth-date-weekday" role="columnheader" key={weekday}>{weekday}</span>
            ))}
            {days.map((date) => {
              const isoDate = toIsoDate(date);
              const isInMonth = date.getMonth() === visibleMonth.getMonth();
              const isDisabled = isoDate < min || isoDate > max;
              const isSelected = isoDate === value;
              return (
                <button
                  className={`birth-date-day${isInMonth ? '' : ' is-outside'}${isSelected ? ' is-selected' : ''}`}
                  type="button"
                  role="gridcell"
                  key={isoDate}
                  disabled={isDisabled}
                  aria-selected={isSelected}
                  aria-label={date.toLocaleDateString('en-US', { dateStyle: 'full' })}
                  onClick={() => {
                    onChange(isoDate);
                    setDraftValue(formatDateInput(isoDate));
                    setIsOpen(false);
                  }}
                >{date.getDate()}</button>
              );
            })}
          </div>
          <div className="birth-date-footer">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setDraftValue('');
              }}
            >Clear</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DatePicker;
