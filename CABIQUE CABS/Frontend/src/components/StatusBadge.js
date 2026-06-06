import React from 'react';

const rideStatusConfig = {
  Active:           { label: 'Confirmed',          bg: 'bg-[#EDF9E6]', text: 'text-[#2D6B14]', dot: 'bg-[#5DBE3A]', pulse: false },
  DriverAssigned:   { label: 'Driver Assigned',    bg: 'bg-[#EBF4FF]', text: 'text-[#1A56A4]', dot: 'bg-[#378ADD]', pulse: true  },
  DriverOnTheWay:   { label: 'Driver on the Way',  bg: 'bg-[#EBF4FF]', text: 'text-[#1A56A4]', dot: 'bg-[#378ADD]', pulse: true  },
  DriverArrived:    { label: 'Driver Arrived',     bg: 'bg-[#FFFBEB]', text: 'text-[#854F0B]', dot: 'bg-[#EF9F27]', pulse: true  },
  RideInProgress:   { label: 'Ride in Progress',   bg: 'bg-[#F0EFFE]', text: 'text-[#3C3489]', dot: 'bg-[#534AB7]', pulse: true  },
  Completed:        { label: 'Completed',           bg: 'bg-[#EDF9E6]', text: 'text-[#2D6B14]', dot: 'bg-[#5DBE3A]', pulse: false },
  Cancelled:        { label: 'Cancelled',           bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]', dot: 'bg-red-500',   pulse: false },
};

const paymentStatusConfig = {
  Pending:   { label: 'Payment Pending',  bg: 'bg-[#FFFBEB]', text: 'text-[#854F0B]' },
  Paid:      { label: 'Paid ✓',           bg: 'bg-[#EDF9E6]', text: 'text-[#2D6B14]' },
  Failed:    { label: 'Payment Failed',   bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]' },
  Cancelled: { label: 'Cancelled',        bg: 'bg-[#F1EFE8]', text: 'text-[#5F5E5A]' },
};

export function RideStatusBadge({ status }) {
  const cfg = rideStatusConfig[status] || rideStatusConfig['Active'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot} ${cfg.pulse ? 'animate-pulse' : ''}`} />
      {cfg.label}
    </span>
  );
}

export function PaymentStatusBadge({ status }) {
  const cfg = paymentStatusConfig[status] || paymentStatusConfig['Pending'];
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      {cfg.label}
    </span>
  );
}
