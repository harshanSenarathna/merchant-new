"use client"
import React, { ChangeEvent, useState } from 'react';
import { useRouter } from "next/navigation";
import Image from "next/image";
import LogoImage from "../../../../public/assets/spemai.png";
import Link from 'next/link';
import FieldWithLabel from '@/components/field-with-label/FieldWithLabel';
import Button from '@/core/button/Button';
import "./ChangePassword.scss";
import "../../login/Login.scss";
import { confirmPassword } from "@/utils/validation";
import { MdArrowBackIos } from 'react-icons/md';

const ChangePassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();


  const handleNewPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewPassword(e.target.value);
    setError("");
  };

  const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPwd(e.target.value);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const errorMessage = confirmPassword(newPassword, confirmPwd);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    console.log("Password successfully changed!");

    router.push("/auth/login");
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
        <h2 className="title">Change password</h2>
        <p className="subtitle">Change your old password</p>
        <form className="form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FieldWithLabel
              label="New Password"
              type="password"
              placeholder="**********"
              value={newPassword}
              onChange={handleNewPasswordChange}
            />
          </div>
          <div className="mb-6">
            <FieldWithLabel
              label="Confirm Password"
              type="password"
              placeholder="**********"
              value={confirmPwd}
              onChange={handleConfirmPasswordChange}
            />
          </div>
          {error && <p className="error-text">{error}</p>}
          <Button buttonText="Save" type="submit"/>
        </form>
      </div>
    </div>
  )
}

export default ChangePassword;
