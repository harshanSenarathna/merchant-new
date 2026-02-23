import React, { useState } from "react";
import { InputProps } from "@/types/core.types";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./PasswordField.scss";

const PasswordField: React.FC<InputProps> = ({
  placeholder = "********",
  value,
  onChange,
  className = "",
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <div className={`password-field-container ${className}`}>
      <div className="input-wrapper">
        <input
          type={isPasswordVisible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="input-field"
        />

        {value && (
          <span className="eye-icon" onClick={togglePasswordVisibility}>
            {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </span>
        )}
      </div>
    </div>
  );
};

export default PasswordField;
