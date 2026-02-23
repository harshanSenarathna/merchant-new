import React from "react";
import { FieldWithLabelProps } from "@/types/core.types";
import Input from "@/core/input/InputField";
import PasswordField from "@/core/password/PasswordField";
import "./FieldWithLabel.scss";

const FieldWithLabel: React.FC<FieldWithLabelProps> = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className={`field-with-label ${className}`}>
      <label className="block">{label}</label>
      {type === "password" ? (
        <PasswordField
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={className}
        />
      ) : (
        <Input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={className}
        />
      )}
    </div>
  );
};

export default FieldWithLabel;
