'use client';

import React, { useState } from 'react';
import '../CreateSubscriptionLink.scss';
import './Configuration.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';
import ColorPicker from '@/components/subscription-link/color-selector/ColorSelector';

export default function ConfigurationForm() {
    const [gatewayConfig, setGatewayConfig] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [description, setDescription] = useState('');
    const [note, setNote] = useState('');
    const [logo, setLogo] = useState('');
    const [bgColor, setBgColor] = useState('#ffffff');
    const [bannerColor, setBannerColor] = useState('#00253D');
    const [bannerTextColor, setBannerTextColor] = useState('#ffffff');
    const [noteColor, setNoteColor] = useState('#FEFAE8');
    const [noteTextColor, setNoteTextColor] = useState('#C66C45');
    const [buttonColor, setButtonColor] = useState('#00253D');
    const [buttonTextColor, setButtonTextColor] = useState('#ffffff');

    const gatewayConfigOptions = [
        { value: 'application1', label: 'Application 1' },
        { value: 'application2', label: 'Application 2' },
        { value: 'application3', label: 'Application 3' },
    ];

  return (
    <div className="general-form">
      <h2 className="section-title">Payment Window Settings</h2>

      <FormField
        label="Gateway Configurations"
        type='select'
        options={gatewayConfigOptions}
        value={gatewayConfig}
        onChange={setGatewayConfig}
        className="input-type-select"
      />

      <FormField label="Company/ Brand Name" value={companyName} onChange={setCompanyName} placeholder="Enter company/ brand name" required />
      <FormField label="Description" value={description} onChange={setDescription} placeholder="Enter description" required />
      <FormField
       label="Company/ Brand Logo"
       type="image"
       value={logo}
       onChange={setLogo}
       required
       />

    <div className="color-settings-grid">
    <div className="row">
        <ColorPicker label="Background Colour" value={bgColor} onChange={setBgColor} />
        <ColorPicker label="Banner Colour" value={bannerColor} onChange={setBannerColor} />
        <ColorPicker label="Banner Text Colour" value={bannerTextColor} onChange={setBannerTextColor} />
        <ColorPicker label="Note Colour" value={noteColor} onChange={setNoteColor} />
    </div>
    <div className="row">
        <ColorPicker label="Note Text Colour" value={noteTextColor} onChange={setNoteTextColor} />
        <ColorPicker label="Button Colour" value={buttonColor} onChange={setButtonColor} />
        <ColorPicker label="Button Text Colour" value={buttonTextColor} onChange={setButtonTextColor} />
        <div className="empty-cell" />
    </div>
    </div>
      <FormField label="Note (Optional)" type="textarea" value={note} onChange={setNote} placeholder="Enter note" className='text-area' />
      

    </div>
  );
}
