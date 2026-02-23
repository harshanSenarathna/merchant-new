import React from 'react';
import './TabSwitcher.scss';

interface TabSwitcherProps {
  tabs: string[];
  value: number;
  onChange: (index: number) => void;
}

export default function TabSwitcher({ tabs, value, onChange }: TabSwitcherProps) {
  return (
    <div className="tab-switcher">
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          className={`tab-btn ${value === idx ? 'active' : ''}`}
          onClick={() => onChange(idx)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
