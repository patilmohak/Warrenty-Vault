import React from 'react';
import { calculateWarrantyStatus } from '../utils/warrantyUtils';

const StatusBadge = ({ expiryDate }) => {
  const warranty = calculateWarrantyStatus(expiryDate);

  return (
    <span className={`status-badge ${warranty.status}`}>
      {warranty.label}
    </span>
  );
};

export default StatusBadge;
