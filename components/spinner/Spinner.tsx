// components/Spinner.tsx
import React from 'react';
import './Spinner.scss'; // You can also use Tailwind or CSS Modules

const Spinner = () => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" />
    </div>
  );
};

export default Spinner;
