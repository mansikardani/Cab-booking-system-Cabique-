import React, { useEffect, useRef, useState } from 'react'
import { Vehicle } from '../../Admin/Vehicle'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loader from '../../loader/Loader'

export const Myvehicel = () => {
    const [loader, setLoader] = useState(false)
    const [open, setopen] = useState(false)
    const [vehicleBrand, setVehicleBrand] = useState()
    const [vehicleModel, setVehicleModel] = useState()
    const [vehicleClass, setVehicleClass] = useState()
    const [vehicleImg, setVehicleImg] = useState()
    const [vehicleNumber, setVehicleNumber] = useState()
    const [puc, setPuc] = useState()
    const [vehicleInsurance, setVehicleInsurance] = useState()
    const [vehicleRC, setVehicleRC] = useState()
    const inputRef1 = useRef()
    const inputRef2 = useRef()
    const inputRef3 = useRef()
    const inputRef4 = useRef()
    const [key, setKey] = useState()
    const vendorID = JSON.parse(localStorage.getItem("session_vid"))
    const brand = [
        { Brand: "Maruti Suzuki", Model: ["swift", "wagon R", "Ertiga"] },
        { Brand: "Hyundai", Model: ["i-20", "varna"] },
        { Brand: "BMW", Model: ["x3", "x5"] },
        { Brand: "Audi", Model: ["Q3", "Q5"] },
        { Brand: "Tata", Model: ["Nexon", "Safari", "Harrier"] },
        { Brand: "Toyota", Model: ["Fortuner", "Innova"] }
    ]

    useEffect(() => {
        if (key) { setVehicleBrand(brand[key].Brand) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

    const data = new FormData()

    const upload = async () => {
        data.append("vehicleBrand", vehicleBrand)
        data.append("vehicleModel", vehicleModel)
        data.append("vehicleClass", vehicleClass)
        data.append("vehicleImg", vehicleImg)
        data.append("vehicleNumber", vehicleNumber)
        data.append("puc", puc)
        data.append("vehicleInsurance", vehicleInsurance)
        data.append("vehicleRC", vehicleRC)
        data.append("vendorID", vendorID)
        if (vehicleBrand && vehicleModel && vehicleClass && vehicleImg && vehicleNumber && puc && vehicleInsurance && vehicleRC && vendorID) {
            setLoader(true)
            axios.post("http://localhost:4040/addVehicle/vehicleAdd", data)
                .then(res => {
                    console.log(res)
                    if (res.data.success === 1) { toast.success(res.data.message); window.location.reload() }
                    else { setLoader(false); toast.error("Fail to upload") }
                })
                .catch(err => console.log(err))
        } else {
            toast.warning("Please Fill all details")
        }
    }

    const selectCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] text-sm";
    const labelCls = "text-xs font-medium uppercase tracking-widest text-[#8A8A8A] mb-1.5 block";

    const DropZone = ({ inputRef, file, onFileChange, label }) => (
        <div>
            <div
                onClick={() => inputRef.current.click()}
                className={`border-2 border-dashed cursor-pointer rounded-xl h-44 flex flex-col items-center justify-center transition-all duration-200 ${file ? 'border-[#5DBE3A]/40 bg-[#F0F9EB]' : 'border-[#D0D0D0] bg-[#F8F8F6] hover:border-[#5DBE3A]/40 hover:bg-[#F0F9EB]'}`}
            >
                <input ref={inputRef} onChange={e => onFileChange(e.target.files[0])} className='hidden' type='file' />
                {!file ? (
                    <div className='text-center px-4'>
                        <div className='text-2xl mb-1'>📎</div>
                        <div className='text-xs font-medium text-[#8A8A8A]'>Click to upload</div>
                    </div>
                ) : (
                    <img className='w-full h-full rounded-xl object-cover' src={URL.createObjectURL(file)} alt={label} />
                )}
            </div>
            <div className='text-center text-xs font-medium text-[#4A4A4A] mt-2'>{label}</div>
        </div>
    )

    return (
        <>
            {loader && <Loader />}
            <div className='flex gap-5 px-2 py-2 mt-5'>
                {/* Sidebar Tabs */}
                <div className='w-48 shrink-0'>
                    <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm overflow-hidden'>
                        <div
                            onClick={() => setopen(false)}
                            className={`p-4 cursor-pointer text-sm font-medium transition-colors duration-200 ${!open ? 'bg-[#5DBE3A] text-white' : 'text-[#4A4A4A] hover:bg-[#F8FCF6]'}`}
                        >My Vehicle</div>
                        <div
                            onClick={() => setopen(true)}
                            className={`p-4 cursor-pointer text-sm font-medium transition-colors duration-200 ${open ? 'bg-[#5DBE3A] text-white' : 'text-[#4A4A4A] hover:bg-[#F8FCF6]'}`}
                        >Add Vehicle</div>
                    </div>
                </div>

                {/* Content */}
                <div className='flex-1'>
                    {!open ? (
                        <Vehicle />
                    ) : (
                        <div className='bg-white rounded-2xl border border-[#E8E8E8] shadow-sm p-6 space-y-5'>
                            <h2 className='text-lg font-semibold text-[#1A1A1A] mb-2'>Add New Vehicle</h2>

                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label className={labelCls}>Vehicle Brand</label>
                                    <select onChange={(e) => setKey(e.target.value)} className={selectCls}>
                                        <option value={null} disabled={key}>Select Brand</option>
                                        {brand.map((a, i) => <option value={i} key={i}>{a.Brand}</option>)}
                                    </select>
                                </div>
                                {key && (
                                    <div>
                                        <label className={labelCls}>Vehicle Model</label>
                                        <select value={vehicleModel} onChange={e => setVehicleModel(e.target.value)} className={selectCls}>
                                            <option disabled={vehicleModel}>Select Model</option>
                                            {brand[key].Model.map((a, i) => <option value={a} key={i}>{a}</option>)}
                                        </select>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className={labelCls}>Vehicle Number</label>
                                <input
                                    value={vehicleNumber}
                                    onChange={e => setVehicleNumber(e.target.value)}
                                    type='text'
                                    placeholder='e.g. GJ-01-AB-1234'
                                    className={selectCls}
                                />
                            </div>
                            
                            <div>
                                <label className={labelCls}>Vehicle Class</label>
                                <select value={vehicleClass || ''} onChange={e => setVehicleClass(e.target.value)} className={selectCls}>
                                    <option value="" disabled>Select Vehicle Class</option>
                                    <option value="Premium SUV">Premium SUV</option>
                                    <option value="Premium Sedan">Premium Sedan</option>
                                    <option value="Standard SUV">Standard SUV</option>
                                    <option value="Standard Sedan">Standard Sedan</option>
                                    <option value="Hatchback">Hatchback</option>
                                    <option value="MPV">MPV</option>
                                </select>
                            </div>

                            <div className='grid grid-cols-2 gap-4'>
                                <DropZone inputRef={inputRef1} file={vehicleImg} onFileChange={setVehicleImg} label="Vehicle Image" />
                                <DropZone inputRef={inputRef2} file={puc} onFileChange={setPuc} label="PUC Certificate" />
                                <DropZone inputRef={inputRef3} file={vehicleInsurance} onFileChange={setVehicleInsurance} label="Vehicle Insurance" />
                                <DropZone inputRef={inputRef4} file={vehicleRC} onFileChange={setVehicleRC} label="Vehicle RC" />
                            </div>

                            <button
                                onClick={upload}
                                className='w-full bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-white font-semibold py-2.5 rounded-xl'
                            >Upload Vehicle</button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}