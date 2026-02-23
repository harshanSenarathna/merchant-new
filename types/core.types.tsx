import { ChangeEvent, ReactNode } from "react";

export interface ButtonProps {
  buttonText?: string;
  onClickHandler?: () => void;
  className?: string;
  isDisabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
  icon?: ReactNode;
  arialabel?: string;
  children?: ReactNode;
}

export interface InputProps {
    type?: string;
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
  }

export interface TextareaProps {
    placeholder?: string;
    value?: string;
    onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
    className?: string;
    rows?: number;
  }
 
export interface FieldWithLabelProps {
    label: string;
    type?: "text" | "password" | "email";
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
  }

export interface DashboardInputWithLabelProps {
    label: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
  }

export interface DashboardTextareaWithLabelProps {
    label: string;
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    className?: string;
  }

export interface DashboardRadioWithLabelProps {
    label: string;
    name: string;
    value: string;
    checked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
  }

export type Option = {
  label: string;
  value: string;
};

export type DropdownFilterProps = {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};