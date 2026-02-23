// components/ipg-card/IPGAppCard.tsx
import React from 'react';
import './IPGAppCard.scss';
import { FaEllipsisV } from 'react-icons/fa';
import { LuCopy } from "react-icons/lu";
import { FiEye, FiEdit} from 'react-icons/fi'
import { IoMdRocket } from "react-icons/io";
import { IoCodeSlash } from "react-icons/io5";
import { MdErrorOutline } from "react-icons/md";

type IPGAppCardProps = {
  title: string;
  description: string;
  status: string;
  appId: string;
  services: string[];
  menuOpen: boolean;
  onToggleMenu: () => void;
};

const IPGAppCard: React.FC<IPGAppCardProps> = ({
  title,
  description,
  status,
  appId,
  services,
  menuOpen,
  onToggleMenu,
}) => {
  const isLive = status === 'live';

const menuItems = isLive
  ? [
      { label: 'View', icon: <FiEye /> },
      { label: 'Deactivate', icon: <MdErrorOutline /> },
      { label: 'Configurations', icon: <IoCodeSlash /> },
    ]
  : [
      { label: 'View', icon: <FiEye /> },
      { label: 'Update', icon: <FiEdit /> },
      { label: 'Deactivate', icon: <MdErrorOutline /> },
      { label: 'Request to go live', icon: <IoMdRocket /> },
      { label: 'Configurations', icon: <IoCodeSlash /> },
    ];

  return (
    <div className="ipgapp-card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{title}</h3>
          <div className='description'>Description</div>
          <p className="card-description">{description}</p>
        </div>
        <div className="card-status">
          <span className={`status-badge ${status}`}>
            {isLive ? 'LIVE' : 'On Development'}
          </span>
          <button className="menu-button" onClick={onToggleMenu}>
            <FaEllipsisV />
          </button>
        </div>
      </div>

      <div className="card-body">
        <p className="card-body-row">APP ID : {appId} <LuCopy /></p>
        <div className="card-body-row">
          <span>Services:</span>
          <div className="services-list">
            {services.map((s, i) => (
              <span key={i} className="service-pill">{s}</span>
            ))}
          </div>
        </div>

      </div>

      {menuOpen && (
        <div className="action-menu">
            {menuItems.map((item, i) => (
            <div key={i} className="menu-item">
                <span className="menu-icon">{item.icon}</span>
                {item.label}
            </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default IPGAppCard;
