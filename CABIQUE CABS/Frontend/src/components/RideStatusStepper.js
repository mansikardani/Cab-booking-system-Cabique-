import React from 'react';

const STEPS = [
  { key: 'Active',          label: 'Ride Confirmed',    icon: '✓', color: 'bg-[#5DBE3A]' },
  { key: 'DriverOnTheWay',  label: 'Driver on the Way', icon: '→', color: 'bg-[#3B8BD4]' },
  { key: 'DriverArrived',   label: 'Driver Arrived',    icon: '!', color: 'bg-[#EF9F27]' },
  { key: 'RideInProgress',  label: 'Ride in Progress',  icon: '▶', color: 'bg-[#534AB7]' },
  { key: 'Completed',       label: 'Ride Completed',    icon: '★', color: 'bg-[#5DBE3A]' },
];

const STEP_DESCRIPTIONS = {
  Active:          'Your ride is confirmed and scheduled.',
  DriverOnTheWay:  'Your driver is heading to the pickup location.',
  DriverArrived:   'Your driver has arrived. Please be ready!',
  RideInProgress:  'You are on your way. Enjoy the ride!',
  Completed:       'You have reached your destination. Thank you!',
};

export default function RideStatusStepper({ currentStatus, onStatusChange, isVendor = false }) {
  const currentIndex = STEPS.findIndex(s => s.key === currentStatus);
  const isCancelled = currentStatus === 'Cancelled';

  if (isCancelled) {
    return (
      <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold flex-shrink-0 text-lg">✕</div>
        <div>
          <p className="font-semibold text-red-700">Ride Cancelled</p>
          <p className="text-sm text-red-500">This ride has been cancelled.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        {STEPS.map((step, idx) => {
          const isDone    = typeof currentIndex === 'number' && idx < currentIndex;
          const isActive  = typeof currentIndex === 'number' && idx === currentIndex;
          const isPending = typeof currentIndex === 'number' && idx > currentIndex;

          return (
            <div key={step.key} className="flex items-start gap-4 pb-4 last:pb-0">
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={[
                    'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500',
                    isDone    ? 'bg-[#5DBE3A] text-white'                          : '',
                    isActive  ? `${step.color} text-white shadow-lg animate-pulse` : '',
                    isPending ? 'bg-[#E8E8E8] text-[#8A8A8A]'                      : '',
                  ].join(' ')}
                >
                  {isDone ? '✓' : step.icon}
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`w-0.5 h-8 mt-1 transition-all duration-700 ${isDone ? 'bg-[#5DBE3A]' : 'bg-[#E8E8E8]'}`} />
                )}
              </div>
              <div className="pt-1.5">
                <p className={[
                  'text-sm font-medium transition-all duration-300',
                  isActive  ? 'text-[#1A1A1A]'   : '',
                  isDone    ? 'text-[#5DBE3A]'    : '',
                  isPending ? 'text-[#8A8A8A]'    : '',
                ].join(' ')}>
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-xs text-[#8A8A8A] mt-0.5">
                    {STEP_DESCRIPTIONS[step.key]}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Vendor controls */}
      {isVendor && currentStatus !== 'Completed' && currentStatus !== 'Cancelled' && (
        <div className="pt-4 border-t border-[#E8E8E8]">
          <p className="text-xs uppercase tracking-widest text-[#8A8A8A] mb-2">Update ride status</p>
          <div className="flex flex-wrap gap-2">
            {currentStatus === 'Active' && (
              <button onClick={() => onStatusChange('DriverOnTheWay')}
                className="px-4 py-2 text-sm bg-[#3B8BD4] text-white rounded-lg hover:opacity-90 transition-all">
                Start Driving
              </button>
            )}
            {currentStatus === 'DriverOnTheWay' && (
              <button onClick={() => onStatusChange('DriverArrived')}
                className="px-4 py-2 text-sm bg-[#EF9F27] text-white rounded-lg hover:opacity-90 transition-all">
                I've Arrived
              </button>
            )}
            {currentStatus === 'DriverArrived' && (
              <button onClick={() => onStatusChange('RideInProgress')}
                className="px-4 py-2 text-sm bg-[#534AB7] text-white rounded-lg hover:opacity-90 transition-all">
                Start Ride
              </button>
            )}
            {currentStatus === 'RideInProgress' && (
              <button onClick={() => onStatusChange('Completed')}
                className="px-4 py-2 text-sm bg-[#5DBE3A] text-white rounded-lg hover:opacity-90 transition-all">
                Complete Ride ✓
              </button>
            )}
            {['Active', 'DriverOnTheWay'].includes(currentStatus) && (
              <button onClick={() => onStatusChange('Cancelled')}
                className="px-4 py-2 text-sm border border-red-400 text-red-500 rounded-lg hover:bg-red-50 transition-all">
                Cancel Ride
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
