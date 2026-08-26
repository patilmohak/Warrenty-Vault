// Constants for calculating warranty status
const MILLISECONDS_IN_A_DAY = 1000 * 60 * 60 * 24;
const EXPIRING_SOON_DAYS = 30;

/**
 * Calculates warranty status and remaining days from an expiry date
 */
export const calculateWarrantyStatus = (expiryDateString) => {
  if (!expiryDateString) {
    return {
      status: 'expired',
      label: 'Expired',
      daysRemaining: 0,
      detailText: 'No expiry date'
    };
  }

  const currentDate = new Date();
  const today = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const parsedExpiry = new Date(expiryDateString);
  const expiryDate = new Date(
    parsedExpiry.getFullYear(),
    parsedExpiry.getMonth(),
    parsedExpiry.getDate()
  );

  const differenceInTime = expiryDate.getTime() - today.getTime();
  const daysRemaining = Math.ceil(differenceInTime / MILLISECONDS_IN_A_DAY);

  // 1. Expired (expiry date has already passed)
  if (daysRemaining < 0) {
    const daysPassed = Math.abs(daysRemaining);
    return {
      status: 'expired',
      label: 'Expired',
      daysRemaining: daysRemaining,
      detailText: daysPassed === 1 ? 'Expired 1 day ago' : `Expired ${daysPassed} days ago`
    };
  }

  // 2. Expiring Soon (expires within 30 days)
  if (daysRemaining <= EXPIRING_SOON_DAYS) {
    let text = `${daysRemaining} days remaining`;
    if (daysRemaining === 0) {
      text = 'Expires today';
    } else if (daysRemaining === 1) {
      text = '1 day remaining';
    }

    return {
      status: 'expiring',
      label: 'Expiring Soon',
      daysRemaining: daysRemaining,
      detailText: text
    };
  }

  // 3. Active (more than 30 days remaining)
  return {
    status: 'active',
    label: 'Warranty Active',
    daysRemaining: daysRemaining,
    detailText: `${daysRemaining} days remaining`
  };
};

/**
 * Formats a date into readable text (e.g. "12 Jan 2026")
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'N/A';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

/**
 * Converts a date into 'YYYY-MM-DD' format for HTML date inputs
 */
export const toInputDateFormat = (dateString) => {
  if (!dateString) return '';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};
