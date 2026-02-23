import React from "react";
import './DashboardTextarea.scss';
import { TextareaProps } from "@/types/core.types";

const DashboardTextarea: React.FC<TextareaProps> = ({
  placeholder = "",
  value,
  onChange,
  className = "",
  rows = 4,
}) => {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`textarea-field ${className}`}
      rows={rows}
    />
  );
};

export default DashboardTextarea;