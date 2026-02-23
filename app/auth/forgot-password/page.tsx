"use client";

import React, { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LogoImage from "../../../public/assets/spemai.png";
import Link from "next/link";
import Button from "@/core/button/Button";
import "../login/Login.scss";
import "./change-password/ChangePassword.scss";
import FieldWithLabel from "@/components/field-with-label/FieldWithLabel";
import { validateEmail } from "@/utils/validation"; // Import email validation
import { MdArrowBackIos } from "react-icons/md";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    console.log("Sending verification code to:", email);

    router.push("/auth/forgot-password/pin-verification");
  }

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
        <h2 className="title">Forgot Password</h2>
        <p className="subtitle">Enter your email address to reset your password</p>
      
        <form className="form" onSubmit={handleSubmit}>
          <FieldWithLabel
            label="Email Address"
            type="text"
            placeholder="olivia@spemai.com"
            value={email}
            onChange={handleEmailChange}
          />
          {error && <p className="error-text">{error}</p>}

          <Button buttonText="Next" type="submit" />
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
