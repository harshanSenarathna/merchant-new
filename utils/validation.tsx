  export const validateEmail = (email: string): string => {
    if (!email) return "Email is required.";
    return "";
  };
 
 export const validatePassword = (password: string): string => {
    if (!password) return "Password is required.";
    return "";
  };
  
  export const confirmPassword = (password: string, confirmPassword: string): string => {
    const passwordError = validatePassword(password);
    if (passwordError) return passwordError;
    if (!password && !confirmPassword) return "Both password fields are required.";
    if (!password) return "Please enter a new password.";
    if (!confirmPassword) return "Please confirm your password.";
    if (password !== confirmPassword) return "Passwords do not match.";
    return "";
};

export const validatePin = (pin: string[]): string => {
  const enteredPin = pin.join("");


  if (enteredPin.length !== 4) {
    return "Please enter a valid 4-digit PIN.";
  }

  if (pin.some((digit) => digit === "")) {
    return "Please fill all the fields.";
  }

  return "";
};



  