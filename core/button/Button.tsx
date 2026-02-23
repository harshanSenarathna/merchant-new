import React from "react";
import { ButtonProps } from "../../types/core.types";
import "./Button.scss";

const Button: React.FC<ButtonProps> = ({
  buttonText,
  onClickHandler,
  className = "",
  isDisabled = false,
  isLoading = false,
  type = "button",
  style,
  icon,
  arialabel,
  children
}) => {
  return (
    <button
      type={type}
      className={`button ${className} ${isDisabled ? "disabled" : ""}`}
      onClick={onClickHandler}
      disabled={isDisabled || isLoading}
      style={style}
      aria-label={arialabel}
    >
      {isLoading ? <span className="loader"></span> : icon}
      {buttonText && <span>{buttonText}</span>}
      {children}
    </button>
  );
};

export default Button;
