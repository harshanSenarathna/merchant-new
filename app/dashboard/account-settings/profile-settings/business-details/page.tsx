'use client';

import React, { useState } from 'react';
import { RiBuilding2Line } from "react-icons/ri";
import '../GeneralDetails.scss';
import '../bank-details/BankDetails.scss';
import './BusinessDetails.scss';
import DashboardInputWithLabel from '@/components/dashboard-input-with-label/DashboardInputWithLabel';
import DashboardTextareaWithLabel from '@/components/dashboard-textarea-with-label/DashboardTextareaWithLabel';
import DashboardRadioWithLabel from '@/components/dashboard-radio-with-label/DashboardRadioWithLabel';

const BusinessDetails = () => {
  const [businessType, setBusinessType] = useState('');
  const [tradingName, setTradingName] = useState('');
  const [principlePlace, setPrinciplePlace] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [correspondentAddress, setCorrespondentAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [tinNo, setTinNo] = useState('');
  const [agreementDate, setAgreementDate] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [registeredName, setRegisteredName] = useState('');
  const [city, setCity] = useState('');
  const [registeredAddress, setRegisteredAddress] = useState('');
  const [email, setEmail] = useState('');
  const [registrationDate, setRegistrationDate] = useState('');
  const [commencementDate, setCommencementDate] = useState('');
  const [vatNo, setVatNo] = useState('');
  const [website, setWebsite] = useState('');
  const [natureOfBusiness, setNatureOfBusiness] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [instagramId, setInstagramId] = useState('');
  const [packageDetails, setPackageDetails] = useState('');

  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [sourceFunds, setSourceFunds] = useState('');
  const [sourceFundsOther, setSourceFundsOther] = useState('');

  const [assetProperty, setAssetProperty] = useState('');
  const [assetInvestments, setAssetInvestments] = useState('');
  const [assetOther, setAssetOther] = useState('');
  const [assetVehicles, setAssetVehicles] = useState('');
  const [assetFinancial, setAssetFinancial] = useState('');


  return (
    <div className="service-provider-details">
      <section className="section">
        <h2 className="section-title">
          <RiBuilding2Line className="icon" /> Business Details ( Company details )
        </h2>
        <div className="business-grid">
          <div className="left-column">
          <div className="input-with-label">
              <label className="input-label">Business Type</label>
              <select className="dashboard-select" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
                <option value="" disabled>Select Business Type</option>
                <option value="savings">Savings</option>
                <option value="current">Current</option>
                <option value="fixed">Fixed Deposit</option>
              </select>
            </div>
            <DashboardInputWithLabel label="Business Trading Name" value={tradingName} onChange={(e) => setTradingName(e.target.value)} />
            <DashboardInputWithLabel label="Principle Place of Business" value={principlePlace} onChange={(e) => setPrinciplePlace(e.target.value)} />
            <DashboardInputWithLabel label="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
            <DashboardInputWithLabel label="Correspondent Address" value={correspondentAddress} onChange={(e) => setCorrespondentAddress(e.target.value)} />
            <DashboardInputWithLabel label="Contact Number" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
            <DashboardInputWithLabel label="Business Registration Number" value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} />
            <DashboardInputWithLabel label="Income Tac File / TIN No." value={tinNo} onChange={(e) => setTinNo(e.target.value)} />
            <DashboardInputWithLabel label="Merchant Agreement Date" value={agreementDate} onChange={(e) => setAgreementDate(e.target.value)} />
          </div>
          <div className="right-column">
          <DashboardInputWithLabel label="Business Category" value={businessCategory} onChange={(e) => setBusinessCategory(e.target.value)} />
            <DashboardInputWithLabel label="Registered Business Name" value={registeredName} onChange={(e) => setRegisteredName(e.target.value)} />
            <DashboardInputWithLabel label="City" value={city} onChange={(e) => setCity(e.target.value)} />
            <DashboardInputWithLabel label="Registered Address" value={registeredAddress} onChange={(e) => setRegisteredAddress(e.target.value)} />
            <DashboardInputWithLabel label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <DashboardInputWithLabel label="Business Registration Date" value={registrationDate} onChange={(e) => setRegistrationDate(e.target.value)} />
            <DashboardInputWithLabel label="Date of Business Commencement" value={commencementDate} onChange={(e) => setCommencementDate(e.target.value)} />
            <DashboardInputWithLabel label="VAT No." value={vatNo} onChange={(e) => setVatNo(e.target.value)} />
            <DashboardInputWithLabel label="Business Website" value={website} onChange={(e) => setWebsite(e.target.value)} />
           </div>
        </div>
        <div className='textarea-grid'>
          <DashboardTextareaWithLabel label="Nature of Business" value={natureOfBusiness} onChange={(e) => setNatureOfBusiness(e.target.value)} />  
        </div>

        <div className='input-grid'>
        <div className="row">
          <div className="left-column">
            <DashboardInputWithLabel label="Facebook Page URL" value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} />
          </div>
          <div className="right-column">
            <DashboardInputWithLabel label="Instagram ID" value={instagramId} onChange={(e) => setInstagramId(e.target.value)} />
          </div>
        </div>
        </div>
        <div className='textarea-grid'>
          <DashboardTextareaWithLabel label="Package Details" value={packageDetails} onChange={(e) => setPackageDetails(e.target.value)} />  
        </div> 
      </section>


      <div className="radio-group">
        <p className="radio-group-title">Monthly Business Income</p>
        <div className="radio-options">
          <DashboardRadioWithLabel label="Less than Rs. 50,000" name="monthlyIncome" value="50000" checked={monthlyIncome === '50000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Rs. 50,001 - Rs. 1,00,000" name="monthlyIncome" value="100000" checked={monthlyIncome === '100000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Rs. 1,00,001 - Rs. 2,00,000" name="monthlyIncome" value="200000" checked={monthlyIncome === '200000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Rs. 2,00,001 - Rs. 4,00,000" name="monthlyIncome" value="400000" checked={monthlyIncome === '400000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Rs. 4,00,001 - Rs. 7,00,000" name="monthlyIncome" value="700000" checked={monthlyIncome === '700000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Rs. 7,00,001 - Rs. 10,00,000" name="monthlyIncome" value="1000000" checked={monthlyIncome === '1000000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
          <DashboardRadioWithLabel label="Above Rs. 10,00,000" name="monthlyIncome" value="above1000000" checked={monthlyIncome === 'above1000000'} onChange={(e) => setMonthlyIncome(e.target.value)} />
        </div>
      </div>

      <div className="radio-group">
        <p className="radio-group-title">Source of funds to the Business</p>
        <div className="radio-options">
          <DashboardRadioWithLabel label="Sales/ Business Turnover" name="sourceFunds" value="sales" checked={sourceFunds === 'sales'} onChange={(e) => setSourceFunds(e.target.value)} />
          <DashboardRadioWithLabel label="Commission Income" name="sourceFunds" value="commission" checked={sourceFunds === 'commission'} onChange={(e) => setSourceFunds(e.target.value)} />
          <DashboardRadioWithLabel label="Sale of Property / Assets" name="sourceFunds" value="saleProperty" checked={sourceFunds === 'saleProperty'} onChange={(e) => setSourceFunds(e.target.value)} />
          <DashboardRadioWithLabel label="Interest income from Investments" name="sourceFunds" value="interest" checked={sourceFunds === 'interest'} onChange={(e) => setSourceFunds(e.target.value)} />
          <DashboardRadioWithLabel label="Other" name="sourceFunds" value="other" checked={sourceFunds === 'other'} onChange={(e) => setSourceFunds(e.target.value)} />
        </div>
        <div className='business-grid'>
          <div className="left-column">
            <DashboardInputWithLabel label="Please Specify" value={sourceFundsOther} onChange={(e) => setSourceFundsOther(e.target.value)} />
          </div>
          <div className='right-column'>
          </div>
        </div>

      </div>

      <div className='radio-group'>
      <p className="radio-group-title">Assets Owned by the Company</p>
      <div className="business-grid">
        <div className="left-column">
          <DashboardInputWithLabel label="Property / Premises" value={assetProperty} onChange={(e) => setAssetProperty(e.target.value)} />
          <DashboardInputWithLabel label="Investments" value={assetInvestments} onChange={(e) => setAssetInvestments(e.target.value)} />
          <DashboardInputWithLabel label="Other" value={assetOther} onChange={(e) => setAssetOther(e.target.value)} />
        </div>
        <div className="right-column">
          <DashboardInputWithLabel label="Motor Vehicles" value={assetVehicles} onChange={(e) => setAssetVehicles(e.target.value)} />
          <DashboardInputWithLabel label="Financial Assets" value={assetFinancial} onChange={(e) => setAssetFinancial(e.target.value)} />
          </div>
      </div>
      </div>


    </div>
  );
};

export default BusinessDetails;