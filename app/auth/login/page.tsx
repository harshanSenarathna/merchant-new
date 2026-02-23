"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LogoImage from "../../../public/assets/spemai.png";
import Link from "next/link";
import FieldWithLabel from "@/components/field-with-label/FieldWithLabel";
import Button from "@/core/button/Button";
import { validateEmail, validatePassword } from "@/utils/validation";
import "./Login.scss";
import { MdArrowBackIos } from "react-icons/md";
import axios, { AxiosError } from "axios";
import { aesEncrypt, aesDecrypt } from '../../../utils/encryption.util';


const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  setErrors({ email: emailError, password: passwordError });

  if (!emailError && !passwordError) {
    try {
      const payload = { email, password };
      const encryptedPayload = aesEncrypt(payload);
      console.log("Encrypted payload:", encryptedPayload);

      const response = await axios.post(
        "https://onepay-merchant-uat.onepayapi.lk/api/user/merchant_login/",
        encryptedPayload,
        {
          headers: { "Content-Type": "text/plain" },
        }
      );

      const encrypted = response.data;
      const decrypted = aesDecrypt(encrypted) as { data: { access_token: string; refresh_token: string; } };
      console.log("Decrypted server payload:", decrypted);

      localStorage.setItem('access_token', decrypted.data.access_token);
      localStorage.setItem("refresh_token", decrypted.data.refresh_token);
      router.push("/dashboard/home");
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          console.error("Login failed:", error.response?.data || error.message);
          alert("Invalid credentials or server error. Please try again.");
        } else if (error instanceof Error) {
          console.error("Login failed:", error.message);
          alert("An unexpected error occurred.");
        } else {
          console.error("Unknown error");
          alert("An unknown error occurred.");
        }
      }
  }
};


  return (
    <div className="login-container">
      <div className="login-wrapper">
        <Image src={LogoImage} alt="Logo" className="logo" />
        <div className="back-container">
          <MdArrowBackIos className="back-icon" />
          <p className="back-text">Back</p>
        </div>
        <h2 className="title">Sign in</h2>
        <p className="subtitle">Login to your Spemai account</p>
      </div>

      <form className="login-wrapper" onSubmit={handleSubmit}>
        <div className="mt-6">
          <FieldWithLabel
            label="User name"
            type="text"
            placeholder="olivia@spemai.com"
            value={email}
            onChange={handleEmailChange}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="mt-5">
          <FieldWithLabel
            label="Password"
            type="password"
            placeholder="**********"
            value={password}
            onChange={handlePasswordChange}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <Link href="/auth/forgot-password">
          <p className="forgot-password">Forgot password?</p>
        </Link>

        <Button buttonText="Login" type="submit"/>
      </form>

      <div className="login-wrapper">
        <p className="terms-text">
          By proceeding, you agree to the
          <a href="https://www.shopify.com/legal/terms" target="_blank" rel="noopener noreferrer" className="terms-link"> Terms and Conditions </a>
          and
          <a href="https://www.shopify.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="terms-link"> Privacy Policy</a>.
        </p>
        <p className="signup-text">
          Don&apos;t have an account? <span className="signup-link">Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
