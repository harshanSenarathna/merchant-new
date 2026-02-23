'use client';

import React, { useState } from 'react';
import { RiUserSharedLine } from "react-icons/ri";
import '../GeneralDetails.scss';
import DashboardInputWithLabel from "../../../../../components/dashboard-input-with-label/DashboardInputWithLabel";


const ContactPersonDetails = () => {
  const [title, setTitle] = useState('');
  const [nicNumber, setNicNumber] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [designation, setDesignation] = useState('');
  const [postalCode, setPostalCode] = useState('');
  return (
    <div className="service-provider-details">
      <section className="section">
        <h2 className="section-title">
          <RiUserSharedLine className="icon" /> Details of the Contact Person
        </h2>

        <div className="business-grid">
          <div className="left-column">
            <DashboardInputWithLabel label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <DashboardInputWithLabel label="NIC Number" value={nicNumber} onChange={(e) => setNicNumber(e.target.value)} />
            <DashboardInputWithLabel label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <DashboardInputWithLabel label="Date of Birth" value={dob} onChange={(e) => setDob(e.target.value)} />
            <DashboardInputWithLabel label="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>

          <div className="right-column">
            <DashboardInputWithLabel label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} />
            <DashboardInputWithLabel label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <DashboardInputWithLabel label="Contact Number" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
            <DashboardInputWithLabel label="Designation" value={designation} onChange={(e) => setDesignation(e.target.value)} />
            <DashboardInputWithLabel label="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
          </div>
        </div>
      </section>      
    </div>
  );
};

export default ContactPersonDetails;