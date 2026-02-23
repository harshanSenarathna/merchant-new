'use client';

import React, { useState } from 'react';
import './DateRangePopup.scss';

interface DateRangePopupProps {
  onApply: (range: { start: string; end: string }) => void;
}

const DateRangePopup: React.FC<DateRangePopupProps> = ({ onApply }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleDateClick = (day: number) => {
    const selected = new Date(currentYear, currentMonth, day);

    if (!startDate || (startDate && endDate)) {
      setStartDate(selected);
      setEndDate(null);
    } else if (selected >= startDate) {
      setEndDate(selected);
    } else {
      setStartDate(selected);
      setEndDate(null);
    }
  };

  const formatDate = (date: Date | null) =>
    date?.toISOString().split('T')[0] || '';

const renderDays = () => {
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const prevMonthDays = getDaysInMonth(currentMonth === 0 ? 11 : currentMonth - 1, currentMonth === 0 ? currentYear - 1 : currentYear);

  const cells = [];

  // Previous month's tail
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push(
      <div key={`prev-${i}`} className="calendar-cell empty">
        {prevMonthDays - i}
      </div>
    );
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = new Date(currentYear, currentMonth, day);
    const isStart = startDate && currentDate.toDateString() === startDate.toDateString();
    const isEnd = endDate && currentDate.toDateString() === endDate.toDateString();
    const inRange =
      startDate &&
      endDate &&
      currentDate > startDate &&
      currentDate < endDate;

    cells.push(
      <div
        key={day}
        className={`calendar-cell ${
          isStart ? 'selected-start' : isEnd ? 'selected-end' : inRange ? 'in-range' : ''
        }`}
        onClick={() => handleDateClick(day)}
      >
        {day}
      </div>
    );
  }

  return cells;
};


  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  return (
    <div className="date-popup-container">
      <div className="calendar-header">
        <button onClick={goToPreviousMonth}>&lt;</button>
        <span>{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
        <button onClick={goToNextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid">
        {daysOfWeek.map((day) => (
          <div key={day} className="calendar-cell header">{day}</div>
        ))}
        {renderDays()}
      </div>
      <button
        className="apply-btn"
        disabled={!startDate || !endDate}
        onClick={() => {
          if (startDate && endDate) {
            onApply({ start: formatDate(startDate), end: formatDate(endDate) });
          }
        }}
      >
        Apply
      </button>
    </div>
  );
};

export default DateRangePopup;
