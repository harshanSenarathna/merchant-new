'use client';

import React, { useState } from 'react';
import './GenerateCodeModal.scss';
import TabSwitcher from './tab-switcher/TabSwitcher'
import ButtonStyleControls from './button-styles-control/ButtonStylesControl';
import PreviewBox from './preview-box/PreviewBox';
import CodeSnippetBox from './code-snippet-box/CodeSnippetBox';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const TAB_OPTIONS = ['Pay Button', 'Payment Card'];

export default function GenerateCodeModal({ isOpen, onClose }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const [buttonText, setButtonText] = useState('Pay Now');
  const [showPaymentMethods, setShowPaymentMethods] = useState(true);
  const [buttonColor, setButtonColor] = useState('#016FD0');
  const [bgColor, setBgColor] = useState('#FFFFFFF');
  const [font, setFont] = useState('SF Pro');
  const [border, setBorder] = useState('Default');

  // Placeholder for code generation
  const generatedCode = `// Copy code to your site
function updateGutters(cm) {
  var gutters = cm.display.gutters,
      __specs = cm.options.gutters;
  removeChildren(gutters);
  for (var i = 0; i < __specs.length; ++i) {
    var gutterClass = __specs[i];
    var elt = gutters.appendChild(
      elt("div")
    );
  }
}
`;

  if (!isOpen) return null;

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal">
        <h2 className="modal-title">
          <span className="green-text">Awesome!</span>
          <span className="subtitle">Copy code to your site!</span>
        </h2>
        <TabSwitcher tabs={TAB_OPTIONS} value={activeTab} onChange={setActiveTab} />
        <div className="modal-content">
        <div className="modal-controls">
            {activeTab === 0 ? (
            <ButtonStyleControls
                buttonText={buttonText}
                onButtonTextChange={setButtonText}
                buttonColor={buttonColor}
                onButtonColorChange={setButtonColor}
                font={font}
                onFontChange={setFont}
                border={border}
                onBorderChange={setBorder}
                showAllInline={true}
            />
            ) : (
            <ButtonStyleControls
                buttonText={buttonText}
                onButtonTextChange={setButtonText}
                buttonColor={buttonColor}
                onButtonColorChange={setButtonColor}
                bgColor={bgColor}
                onBgColorChange={setBgColor}
                font={font}
                onFontChange={setFont}
                border={border}
                onBorderChange={setBorder}
                showPaymentMethods={showPaymentMethods}
                onShowPaymentMethodsChange={setShowPaymentMethods}
                showAllInline={false}
            />
            )}
        </div>

        <div className="modal-preview">
            <PreviewBox
            activeTab={activeTab}
            buttonText={buttonText}
            buttonColor={buttonColor}
            bgColor={bgColor}
            font={font}
            border={border}
            showPaymentMethods={showPaymentMethods}
            />
        </div>
        </div>

        <button className="generate-btn">Generate Code</button>
        <CodeSnippetBox code={generatedCode} />
        <div className='modal-actions'>
            <button className="close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
