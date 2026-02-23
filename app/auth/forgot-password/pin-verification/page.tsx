"use client";

import React, { useRef, useState } from 'react';
import { useRouter } from "next/navigation";
import Image from "next/image";
import LogoImage from "../../../../public/assets/spemai.png";
import Link from 'next/link';
import "./PinVerification.scss";
import "../../login/Login.scss";
import Button from '@/core/button/Button';
import { validatePin } from "@/utils/validation";
import { MdArrowBackIos } from 'react-icons/md';

const PinVerification = () => {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;

    // Allow only numbers
    if (!/^\d$/.test(value)) {
      e.target.value = "";
      return;
    }

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setError("");

    // Move to next input if not last
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && index > 0 && !e.currentTarget.value) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validatePin(pin);
    if (validationError) {
      setError(validationError);
      return;
    }

    console.log("Verifying PIN:", pin.join(""));

    router.push("/auth/forgot-password/change-password");
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <Image src={LogoImage} alt="Logo" width={150} height={150} className="logo" />
        <Link href="/auth/login">
          <div className="back-container">
            <MdArrowBackIos className="back-icon" />
            <p className="back-text">Back</p>
          </div>
        </Link>
        <h2 className="title">Enter PIN code</h2>
        <p className="subtitle">
          We have sent a verification code to <span className="highlighted-text">test@gmail.com</span>
        </p>

        <form className="form" onSubmit={handleVerify}>
          <div className="input-group">
            {[...Array(4)].map((_, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                className="pin-input"
                onChange={(e) => handleInput(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                ref={(el) => { inputsRef.current[i] = el; }}
              />
            ))}
          </div>

          {error && <p className="error-text">{error}</p>}

          <Button buttonText="Verify" type="submit" />
        </form>
      </div>
    </div>
  );
};

export default PinVerification;
