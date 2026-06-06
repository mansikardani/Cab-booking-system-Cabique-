import React from 'react';
import LiveTracking from '../LiveTracking';

export const LiveTrackModal = ({ isOpen, onClose, ride }) => {
    if (!isOpen || !ride) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E8]">
                    <div>
                        <h2 className="text-base font-semibold text-[#1A1A1A]">Live Tracking</h2>
                        <p className="text-xs text-[#8A8A8A] capitalize">{ride.pickupLocation} → {ride.dropLocation}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8F8F6] text-[#4A4A4A] hover:bg-[#E8E8E8] transition-colors"
                    >✕</button>
                </div>

                {/* Ride Status Stepper preview */}
                <div className="px-5 py-4 border-b border-[#E8E8E8]">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 bg-[#5DBE3A] rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-[#1A1A1A]">
                            {{
                                Active: 'Ride Confirmed',
                                DriverOnTheWay: 'Driver is on the way',
                                DriverArrived: 'Driver has arrived!',
                                RideInProgress: 'Your ride is in progress',
                                Completed: 'Ride completed',
                            }[ride.rideStatus] || 'Scheduled'}
                        </span>
                    </div>
                    {/* Mini progress */}
                    <div className="flex gap-1 mt-2">
                        {['Active', 'DriverOnTheWay', 'DriverArrived', 'RideInProgress', 'Completed'].map((s, i) => {
                            const statusOrder = ['Active', 'DriverOnTheWay', 'DriverArrived', 'RideInProgress', 'Completed'];
                            const cur = statusOrder.indexOf(ride.rideStatus);
                            const done = i <= cur;
                            return <div key={s} className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${done ? 'bg-[#5DBE3A]' : 'bg-[#E8E8E8]'}`} />;
                        })}
                    </div>
                </div>

                {/* Map */}
                <div className="p-0">
                    <LiveTracking
                        pickupCity={ride.pickupLocation}
                        dropCity={ride.dropLocation}
                        rideStatus={ride.rideStatus}
                    />
                    {/* Fallback for non-active statuses */}
                    {!['DriverOnTheWay', 'DriverArrived', 'RideInProgress'].includes(ride.rideStatus) && (
                        <div className="px-5 py-6 text-center text-sm text-[#8A8A8A]">
                            Live map tracking is available once the driver starts moving.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
