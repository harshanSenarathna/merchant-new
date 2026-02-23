import React from 'react';
import './ButtonStyleControls.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';
import ColorPicker from '../../color-selector/ColorSelector';
import ToggleSwitch from '../../toggle-switch/ToggleSwitch';

interface ButtonStyleControlsProps {
  buttonText: string;
  onButtonTextChange: (value: string) => void;
  buttonColor: string;
  onButtonColorChange: (value: string) => void;
  bgColor?: string;
  onBgColorChange?: (value: string) => void;
  font: string;
  onFontChange: (value: string) => void;
  border: string;
  onBorderChange: (value: string) => void;
  showPaymentMethods?: boolean;
  onShowPaymentMethodsChange?: (v: boolean) => void;
  showAllInline?: boolean;
}

const fontsOptions = [
  { label: 'Arial', value: 'Arial' },
  { label: 'Helvetica', value: 'Helvetica' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Courier New', value: 'Courier New' },
];

const borderOptions = [
  { label: 'Default', value: 'Default' },
  { label: 'None', value: 'None' },
  { label: 'Solid', value: 'Solid' },
  { label: 'Dashed', value: 'Dashed' },
  { label: 'Dotted', value: 'Dotted' },
];

export default function ButtonStyleControls(props: ButtonStyleControlsProps) {
  return (
    <div className="controls-section">
      <div className="input-row">
        <label className="field-label">Button text change</label>
        <FormField
          label=""
          value={props.buttonText}
          onChange={props.onButtonTextChange}
        />
      </div>

      <div className="break-line" />

      {props.onShowPaymentMethodsChange && (
        <>
          <div className="input-row override-justify">
            <label className="field-label">Show payment methods</label>
            <ToggleSwitch
              enabled={!!props.showPaymentMethods}
              onToggle={() =>
                props.onShowPaymentMethodsChange?.(!props.showPaymentMethods)
              }
              showLabels={false}
            />
          </div>
          <div className="break-line" />
        </>
      )}

      <div className="input-row">
        <label className="field-label">Button style change</label>

        {props.showAllInline ? (
          <div className="style-row single-row">
            <div className="field-col">
              <ColorPicker
                label="Button Colour"
                value={props.buttonColor}
                onChange={props.onButtonColorChange}
                showHexValue
                className='compact-picker'
              />
            </div>
            <div className="field-col">
              <FormField
                label="Font"
                type="select"
                value={props.font}
                onChange={props.onFontChange}
                options={fontsOptions}
              />
            </div>
            <div className="field-col">
              <FormField
                label="Border"
                type="select"
                value={props.border}
                onChange={props.onBorderChange}
                options={borderOptions}
              />
            </div>
          </div>
        ) : (
          <>
            <div className="style-row">
              <div className="field-col">
                <ColorPicker
                  label="Button Colour"
                  value={props.buttonColor}
                  onChange={props.onButtonColorChange}
                  showHexValue
                  className='compact-picker'
                />
              </div>
              {props.bgColor && props.onBgColorChange && (
                <div className="field-col">
                  <ColorPicker
                    label="Background Colour"
                    value={props.bgColor}
                    onChange={props.onBgColorChange}
                    showHexValue
                    className='compact-picker'
                  />
                </div>
              )}
            </div>
            <div className="style-row">
              <div className="field-col">
                <FormField
                  label="Font"
                  type="select"
                  value={props.font}
                  onChange={props.onFontChange}
                  options={fontsOptions}
                />
              </div>
              <div className="field-col">
                <FormField
                  label="Border"
                  type="select"
                  value={props.border}
                  onChange={props.onBorderChange}
                  options={borderOptions}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
