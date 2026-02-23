'use client';

import React, { useState } from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import './TransactionTable.scss';
import { FiEye, FiEdit, FiTrash2 } from 'react-icons/fi'
import { RiLinkM } from "react-icons/ri";
import { IoCodeSlash } from "react-icons/io5";
import { CiPause1 } from "react-icons/ci";
import { MdErrorOutline } from "react-icons/md";


type Header = { label: string; key: string };
type ActionItem<T> = { label: string; action: (row: T) => void };


export type TransactionTableProps<T> = {
  headers: Header[];
  data: T[];
  onView?: (row: T) => void;
  actions?: ActionItem<T>[];
  renderCell?: (key: string, row: T) => React.ReactNode;
  showActions?: boolean;
};

function TransactionTable<T extends { [key: string]: unknown }>({
  headers,
  data,
  onView,
  renderCell,
  actions = [],
  showActions = true,
}: TransactionTableProps<T>) {
  const [activeRow, setActiveRow] = useState<number | null>(null);

  // const toggleMenu = (rowIndex: number) => {
  //   setActiveRow(activeRow === rowIndex ? null : rowIndex);
  // };

  // const handleView = (row: T) => {
  //   if (onView) onView(row);
  //   else console.warn('onView handler not provided.');
  // };


  return (
    <div className="table-responsive" >
      <div className="table-container">
        <table className="transaction-table">
          <thead>
            <tr>
              {headers.map((header, i) => (
                <th key={i}>{header.label}</th>
              ))}
              {showActions && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {headers.map((header, j) => (
                  <td key={j}>
                    {renderCell
                      ? renderCell(header.key, row)
                      : (row[header.key] as React.ReactNode)}
                  </td>
                ))}
                {showActions && (
                  <td className="action-cell">
                    <button
                      className="action-button"
                      onClick={() => setActiveRow(activeRow === i ? null : i)}
                    >
                      <FiMoreHorizontal />
                    </button>
                    {activeRow === i && (
                      <div className="action-menu">
                        {onView && (
                          <button onClick={() => onView(row)} className="view-action-button">
                            <FiEye className="icon" />
                            <span>View</span>
                          </button>
                        )}
                        {actions
                          .filter(action => action.label.toLowerCase() !== 'view')
                          .map((action, idx) => {
                            const lowerLabel = action.label.toLowerCase();
                            let Icon;
                            if (lowerLabel === 'edit') Icon = FiEdit;
                            else if (lowerLabel === 'delete') Icon = FiTrash2;
                            else if (lowerLabel === 'copy link') Icon = RiLinkM;
                            else if (lowerLabel === 'dev config') Icon = IoCodeSlash;
                            else if (lowerLabel === 'pause') Icon = CiPause1;
                            else if (lowerLabel === 'inactive') Icon = MdErrorOutline;
                            return (
                              <button
                                key={idx}
                                onClick={() => action.action(row)}
                                className={`extra-action-button ${lowerLabel === 'delete' ? 'delete' : ''}`}
                              >
                                {Icon && <Icon className="icon" />}
                                <span>{action.label}</span>
                              </button>
                            );
                          })}
                      </div>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
