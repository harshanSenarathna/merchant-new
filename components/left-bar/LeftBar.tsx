'use client';

import React, { useState } from 'react';
import './LeftBar.scss';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import OnePay from '../../public/assets/onepay.png';
import User from '../../public/assets/user.png';
import { GoHome } from "react-icons/go";
import { LiaMoneyBillWaveSolid } from "react-icons/lia";
import { BsCurrencyDollar } from "react-icons/bs";
import { CiBank } from "react-icons/ci";
import { HiArrowUturnRight } from "react-icons/hi2";
import { FiFileText } from "react-icons/fi";
import { GoStack } from "react-icons/go";
import { IoBookmarkOutline } from "react-icons/io5";
import { LuUsersRound } from "react-icons/lu";
import { IoCodeSlash } from "react-icons/io5";
import { LuCircleUserRound } from "react-icons/lu";
import { SlSettings } from "react-icons/sl";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { PiSignOut } from "react-icons/pi";

interface MenuItem {
  label: string;
  path?: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

const topMenuItems = [
  { icon: <GoHome />, label: 'Dashboard', path: '/dashboard/home' },
  { icon: <LiaMoneyBillWaveSolid />, label: 'Transactions', path: '/dashboard/transactions' },
  {
    icon: <BsCurrencyDollar />, label: 'Payments', children: [
      { label: 'Payment Links', path: '/dashboard/payments/payment-links' },
      { label: 'Invoice', path: '/dashboard/payments/invoice' },
      {
        label: 'Payment Page', children: [
          { label: 'Create Page', path: '/dashboard/payments/payment-page/create-page' },
          { label: 'Create Items', path: '/dashboard/payments/payment-page/create-items' },
        ]
      },
      { label: 'Subscription Link', path: '/dashboard/payments/subscription-link' },
    ]
  },
  { icon: <CiBank />, label: 'Payouts', path: '/dashboard/payouts' },
  { icon: <HiArrowUturnRight />, label: 'Refund Request', path: '/dashboard/refund-request' },
  {
    icon: <FiFileText />, label: 'Reports', children: [
      { label: 'Transaction History Reports', path: '/dashboard/reports/transaction-history-reports' },
      { label: 'Settlement Reports', path: '/dashboard/reports/settlement-reports' }
    ]
  },
  { icon: <GoStack />, label: 'Installment Plan', path: '/dashboard/installment-plan' },
  { icon: <IoBookmarkOutline />, label: 'Discounts', path: '/dashboard/discounts' },
  { icon: <LuUsersRound />, label: 'Customers', path: '/dashboard/customers' },
    {
    icon: <IoCodeSlash />, label: 'Developer Configurations', children: [
      { label: 'IPG Apps', path: '/dashboard/developer-configurations/ipg-apps' },
      { label: 'App & Integration', path: '/dashboard/developer-configurations/app-integrations' },
      { label: 'Developer Logs', path: '/dashboard/developer-configurations/developer-logs' },
    ]
  }
];

const bottomMenuItems = [
  { icon: <SlSettings />, label: 'Settings & Privacy', path: '/dashboard/settings-privacy' },
  {
    icon: <LuCircleUserRound />, label: 'Account Settings', children: [
      { label: 'Profile Settings', path: '/dashboard/account-settings/profile-settings' },
      { label: 'User Management', path: '/dashboard/account-settings/user-management' },
      { label: 'Billing and Subscription', path: '/dashboard/account-settings/billing-and-subscription' },
      { label: 'Change Password', path: '/dashboard/account-settings/chnage-password' },
    ]
  },
];


const LeftBar = () => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (label: string) => {
    setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
  };

const renderMenuItems = (items: MenuItem[], level = 0) =>
    items.map((item, index) => {
      const isActive = item.path && pathname.startsWith(item.path);
      const hasChildren = (item.children?.length ?? 0) > 0;
      const isOpen = openMenus[item.label];

      return (
        <div key={index} className={`menu-item level-${level}`}>
          {item.path && !hasChildren ? (
            <Link href={item.path} className={`item ${isActive ? 'active' : ''}`}>
              {item.icon && <span className="icon">{item.icon}</span>}
              <span>{item.label}</span>
            </Link>
          ) : (
            <div
              className={`item ${isActive ? 'active' : ''}`}
              onClick={() => hasChildren ? toggleMenu(item.label) : null}
            >
              {item.icon && <span className="icon">{item.icon}</span>}
              <span>{item.label}</span>
              {hasChildren && (
                <span className="arrow-icon">
                  {isOpen ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
                </span>
              )}
            </div>
          )}
          {hasChildren && isOpen && (
            <div className="submenu">
              {renderMenuItems(item.children ?? [], level + 1)}
            </div>
          )}
        </div>
      );
    });

  return (
<aside className="leftbar" >
  <div className="image-wrapper">
    <Image src={OnePay} alt="onepay" className="onepay-image" />
  </div>

  <div className="menu-section">
    <div className="menu-items">
      {renderMenuItems(topMenuItems)}
    </div>

    <div className="bottom-section">
      <div className="menu-items">
        {renderMenuItems(bottomMenuItems)}
      </div>

      <div className='user-info'>
        <div className='user-image-wrapper'>
          <div>
            <Image src={User} alt="user" className="user-image" />
          </div>
          <div className='user-details'>
            <span className="user-name">Alison Eyo</span>
            <span className="user-email">@thealisoneyo </span>
          </div>
        </div>
        <div>
          <PiSignOut className='user-logout' />
        </div>
      </div>
    </div>
  </div>
</aside>

  );
};

export default LeftBar;
