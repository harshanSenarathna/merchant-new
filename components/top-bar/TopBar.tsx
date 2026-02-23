import React from 'react';
import './TopBar.scss';
import Image from 'next/image';
import userimage from '../../public/assets/userimage.png';
import { IoMdMenu } from "react-icons/io";
import { useEnv } from '@/context/EnvContext';

const TopBar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const { isLive, setIsLive } = useEnv();
  return (
    <div className="topbar-wrapper">
      <div className="topbar-left">
        {/* Menu button for small screens */}
        <button
          onClick={toggleSidebar}
          className="menu-icon"
          aria-label="Toggle sidebar"
        >
          <IoMdMenu size={24} />
        </button>
      </div>

      <div className="topbar-right">
        <div className="env-toggle">
          <span className="env-label">Test</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={isLive}
              onChange={(e) => setIsLive(e.target.checked)}
            />
            <span className="slider" />
          </label>
          <span className="env-label">Live</span>
        </div>

        <div className="user-info">
          <Image src={userimage} alt="User" width={32} height={32} className="avatar" />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
