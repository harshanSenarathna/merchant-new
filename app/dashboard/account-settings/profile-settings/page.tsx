"use client";

import React, { useState } from "react";
import { PiUserList } from "react-icons/pi";
import { RiUserSharedLine } from "react-icons/ri";
import { GoStack } from "react-icons/go";
import './GeneralDetails.scss';
import Image from 'next/image';
import UpdateProfile from "../../../../public/assets/updateprofile.png"
import { RiLockPasswordLine } from "react-icons/ri";

import DashboardInputWithLabel from "../../../../components/dashboard-input-with-label/DashboardInputWithLabel";

const GeneralDetails: React.FC = () => {
const [name, setName] = useState('');
const [address, setAddress] = useState('');
const [registrationNo, setRegistrationNo] = useState('');
const [contactPersonName, setContactPersonName] = useState('');
const [designation, setDesignation] = useState('');
const [contactNo, setContactNo] = useState('');

const [lankaQR, setLankaQR] = useState('');
const [businessCategory, setBusinessCategory] = useState('');
const [businessType, setBusinessType] = useState('');
const [registeredBusinessName, setRegisteredBusinessName] = useState('');
const [registerNumber, setRegisterNumber] = useState('');
const [email, setEmail] = useState('');
const [incomeTaxNumber, setIncomeTaxNumber] = useState('');

const [commissionVisa, setCommissionVisa] = useState('');
const [commissionJustPay, setCommissionJustPay] = useState('');
const [commissionRateQR, setCommissionRateQR] = useState('');
const [merchantAgreementDate, setMerchantAgreementDate] = useState('');
const [correspondenceAddress, setCorrespondenceAddress] = useState('');
  return (
    <div className="service-provider-details">
      <section className="section">
        <h2 className="section-title">
          <PiUserList className="icon" /> Service Provider (Aggregator) Details
        </h2>

        <div className="input-grid">
          <DashboardInputWithLabel label="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <DashboardInputWithLabel label="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          <DashboardInputWithLabel label="Registration No." value={registrationNo} onChange={(e) => setRegistrationNo(e.target.value)} />

          <div className="row">
            <div className="left-column">
              <DashboardInputWithLabel label="Contact Person Name" value={contactPersonName} onChange={(e) => setContactPersonName(e.target.value)} />
              <DashboardInputWithLabel label="Designation" value={designation} onChange={(e) => setDesignation(e.target.value)} />
            </div>
            <div className="right-column">
            <DashboardInputWithLabel label="Contact No" value={contactNo} onChange={(e) => setContactNo(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          <RiUserSharedLine className="icon" /> KYC Details
        </h2>

        <div className="kyc-grid">
          <div className="kyc-card">
            <p className="kyc-title">KYC Approved Date</p>
            <p className="kyc-value">10/02/2024</p>
            <p className="kyc-subtext">9 months ago</p>
          </div>
          <div className="kyc-card">
            <p className="kyc-title">Next KYC Date</p>
            <p className="kyc-value">10/12/2024</p>
            <p className="kyc-subtext">1 month remaining</p>
          </div>
          <div className="kyc-card">
            <p className="kyc-title">Approval Status</p>
            <p className="kyc-status-approved">Approved</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          <GoStack className="icon" /> Package Details
        </h2>

        <div className="package-grid">
          <div className="package-row">
            <div className="package-item">
              <p className="package-label">Name of the package</p>
              <p className="package-value">Premium</p>
            </div>
            <div className="package-item">
              <p className="package-label">Transaction fees</p>
              <p className="package-value">100lkr</p>
            </div>
            <div className="package-item">
              <p className="package-label">Cross Boarder fees</p>
              <p className="package-value">100lkr</p>
            </div>
            <div className="package-item">
              <p className="package-label">Payout fees</p>
              <p className="package-value">100lkr</p>
            </div>
          </div>
        </div>
        <div className="border">
        </div> 
      </section>

      <section className="section">
        <div className="business-grid">
          <div className="left-column">
            <DashboardInputWithLabel label="LankaQR MID" placeholder="Not Available" value={lankaQR} onChange={(e) => setLankaQR(e.target.value)} />
            <DashboardInputWithLabel label="Business Category" placeholder="Partnership" value={businessCategory} onChange={(e) => setBusinessCategory(e.target.value)} />
            <DashboardInputWithLabel label="Business Type" placeholder="Stationary/Communication" value={businessType} onChange={(e) => setBusinessType(e.target.value)} />
            <DashboardInputWithLabel label="Registered Business Name" placeholder="fgfhdfg" value={registeredBusinessName} onChange={(e) => setRegisteredBusinessName(e.target.value)} />
            <DashboardInputWithLabel label="Register Number" placeholder="hfghd" value={registerNumber} onChange={(e) => setRegisterNumber(e.target.value)} />
            <DashboardInputWithLabel label="Email" placeholder="sample@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <DashboardInputWithLabel label="Income Tax Number" placeholder="sdsds" value={incomeTaxNumber} onChange={(e) => setIncomeTaxNumber(e.target.value)} />
          </div>

          <div className="right-column">
            <DashboardInputWithLabel label="Commission Rate for Visa/Master" placeholder="4" value={commissionVisa} onChange={(e) => setCommissionVisa(e.target.value)} />
            <DashboardInputWithLabel label="Commission Rate for JustPay" placeholder="4" value={commissionJustPay} onChange={(e) => setCommissionJustPay(e.target.value)} />
            <DashboardInputWithLabel label="Commission for RateQR" placeholder="4" value={commissionRateQR} onChange={(e) => setCommissionRateQR(e.target.value)} />
            <DashboardInputWithLabel label="Merchant Agreement Date" placeholder="2021-03-23T18:30:00.000Z" value={merchantAgreementDate} onChange={(e) => setMerchantAgreementDate(e.target.value)} />
            <DashboardInputWithLabel label="Correspondence Address" placeholder="Not Available" value={correspondenceAddress} onChange={(e) => setCorrespondenceAddress(e.target.value)} />

             <div className="border">
              </div> 
              <div className="password-reset">
                <p className="upload-label">Password Reset</p>
                <a href="#" className="change-password-link">
                  <RiLockPasswordLine className="password-icon" />
                  Change Password
                </a>
              </div>
          </div>
        </div>
        <div className="upload-profile">
          <p className="upload-label">Upload Profile</p>
          <Image src={UpdateProfile} alt="Profile" className="profile-image" />
        </div>
      </section>
    </div>
  );
};

export default GeneralDetails;
