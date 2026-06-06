import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from '../../loader/Loader'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { gujaratCities } from '../../utils/gujaratCities'

// City autocomplete dropdown
function CityDropdown({ value, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const filtered = gujaratCities.filter(c => c.toLowerCase().includes((value || '').toLowerCase()));

  return (
    <div className="relative">
      <input
        type="text"
        value={value || ''}
        autoComplete="off"
        placeholder={placeholder}
        onChange={e => { onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 180)}
        className="w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] text-sm"
      />
      {open && filtered.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-[#E8E8E8] rounded-xl shadow-lg max-h-40 overflow-y-auto">
          {filtered.map(c => (
            <div
              key={c}
              onMouseDown={() => { onChange(c.toLowerCase()); setOpen(false); }}
              className="px-4 py-2 hover:bg-[#F0F9EB] cursor-pointer text-sm text-[#1A1A1A] transition-colors"
            >
              {c}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const AddRide = () => {
  const [loader, setLoader] = useState(false)
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropLocation, setDropLocation] = useState('')
  const [date, setDate] = useState()
  const [time, setTime] = useState()
  const [availableSeat, setAvailableSeat] = useState()
  const [price, setPrice] = useState()
  const [carId, setCarId] = useState()
  const [car, setCar] = useState()
  const set = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const navigate = useNavigate()
  const vendorId = JSON.parse(localStorage.getItem("session_vid"))

  const minDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
    setLoader(true)
    axios.post("http://localhost:4040/addVehicle/getVehicleId", { vendorID: vendorId })
      .then(res => { setLoader(false); setCar(res.data.result) })
      .catch(err => console.log(err))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const upload = () => {
    if (!pickupLocation || !dropLocation || !date || !time || !availableSeat || !price || !carId || !vendorId) {
      toast.warning("Please fill in all details")
      return;
    }
    if (!gujaratCities.some(c => c.toLowerCase() === pickupLocation.toLowerCase())) {
      toast.warning("Please select a valid pickup city from the list.");
      return;
    }
    if (!gujaratCities.some(c => c.toLowerCase() === dropLocation.toLowerCase())) {
      toast.warning("Please select a valid drop city from the list.");
      return;
    }
    if (pickupLocation.toLowerCase() === dropLocation.toLowerCase()) {
      toast.warning("Pickup and drop locations cannot be the same.");
      return;
    }
    const data = { pickupLocation: pickupLocation.trim().toLowerCase(), dropLocation: dropLocation.trim().toLowerCase(), date, time, availableSeat, price, carId, vendorId }
    setLoader(true)
    axios.post("http://localhost:4040/ride/addRide", data)
      .then(() => { setLoader(false); toast.success("Ride published successfully!"); navigate("/v_ride_inquiry") })
      .catch(err => { console.log(err); setLoader(false); toast.error("Failed to publish ride."); })
  }

  const inputCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] text-sm";
  const labelCls = "text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1.5 block";

  return (
    <>
      {loader && <Loader />}
      <div className='min-h-[60vh] flex items-start justify-center py-10 px-4'>
        <div className='glass rounded-2xl shadow-xl p-8 w-full max-w-lg space-y-5'>
          <h2 className='text-xl font-semibold text-[#1A1A1A] mb-2'>Add New Ride</h2>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className={labelCls}>From</label>
              <CityDropdown value={pickupLocation} onChange={setPickupLocation} placeholder="Pickup city" />
            </div>
            <div>
              <label className={labelCls}>To</label>
              <CityDropdown value={dropLocation} onChange={setDropLocation} placeholder="Drop city" />
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className={labelCls}>Date</label>
              <input value={date} onChange={e => setDate(e.target.value)} className={inputCls} type='date' min={minDate} />
            </div>
            <div>
              <label className={labelCls}>Time</label>
              <input value={time} onChange={e => setTime(e.target.value)} className={inputCls} type='time' />
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className={labelCls}>Price (₹)</label>
              <input value={price} onChange={e => setPrice(e.target.value)} className={inputCls} type='number' min="1" placeholder='Fare amount' />
            </div>
            <div>
              <label className={labelCls}>Available Seats</label>
              <select onChange={e => setAvailableSeat(e.target.value)} className={inputCls}>
                <option value="">Select Seats</option>
                {set.map((e, i) => <option key={i} value={e}>{e}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls}>Select Vehicle</label>
            <select onChange={e => setCarId(e.target.value)} className={inputCls}>
              {car?.length === 0 ? <option disabled>No vehicle added yet</option> : <option value="">Select Vehicle</option>}
              {car?.length > 0 && car.map((e, i) => (
                <option key={i} value={e._id}>{`${e.vehicleBrand} - ${e.vehicleModel}`}</option>
              ))}
            </select>
          </div>

          <button onClick={upload} className='w-full bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-white font-semibold py-2.5 rounded-xl'>
            Publish Ride
          </button>
        </div>
      </div>
    </>
  )
}
