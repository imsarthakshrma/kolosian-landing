import React from 'react';
import './BranchingIcon.css';

const BranchingIcon = () => {
  return (
    <svg 
      className="branching-icon" 
      width="120" 
      height="120" 
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Central node */}
      <circle cx="60" cy="60" r="4" fill="#000000" />
      
      {/* Primary branches */}
      <line x1="60" y1="60" x2="60" y2="20" stroke="#000000" strokeWidth="1.5" />
      <line x1="60" y1="60" x2="30" y2="90" stroke="#000000" strokeWidth="1.5" />
      <line x1="60" y1="60" x2="90" y2="90" stroke="#000000" strokeWidth="1.5" />
      
      {/* Secondary branches from top */}
      <line x1="60" y1="20" x2="45" y2="10" stroke="#000000" strokeWidth="1" />
      <line x1="60" y1="20" x2="75" y2="10" stroke="#000000" strokeWidth="1" />
      
      {/* Secondary branches from left */}
      <line x1="30" y1="90" x2="15" y2="100" stroke="#000000" strokeWidth="1" />
      <line x1="30" y1="90" x2="25" y2="105" stroke="#000000" strokeWidth="1" />
      
      {/* Secondary branches from right */}
      <line x1="90" y1="90" x2="105" y2="100" stroke="#000000" strokeWidth="1" />
      <line x1="90" y1="90" x2="95" y2="105" stroke="#000000" strokeWidth="1" />
      
      {/* End nodes */}
      <circle cx="60" cy="20" r="3" fill="#000000" />
      <circle cx="30" cy="90" r="3" fill="#000000" />
      <circle cx="90" cy="90" r="3" fill="#000000" />
      
      {/* Terminal nodes */}
      <circle cx="45" cy="10" r="2" fill="#000000" />
      <circle cx="75" cy="10" r="2" fill="#000000" />
      <circle cx="15" cy="100" r="2" fill="#000000" />
      <circle cx="25" cy="105" r="2" fill="#000000" />
      <circle cx="105" cy="100" r="2" fill="#000000" />
      <circle cx="95" cy="105" r="2" fill="#000000" />
    </svg>
  );
};

export default BranchingIcon;