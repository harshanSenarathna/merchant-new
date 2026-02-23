import React from 'react';
import './ToggleSwitch.scss';

type ToggleSwitchProps = {
  enabled: boolean;
  onToggle: () => void;
  showLabels?: boolean;
};

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  enabled,
  onToggle,
  showLabels = true,
}) => {
  return (
    <div className="toggle-switch" onClick={onToggle}>
      {showLabels && (
        <span className={`label ${!enabled ? 'active' : ''}`}>Disabled</span>
      )}
      <div className={`switch ${enabled ? 'enabled' : ''}`}>
        <div className="slider" />
      </div>
      {showLabels && (
        <span className={`label ${enabled ? 'active' : ''}`}>Enabled</span>
      )}
    </div>
  );
};

export default ToggleSwitch;
