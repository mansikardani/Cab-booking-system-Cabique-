import React, { useEffect, useRef, useState } from 'react'
import { BiShowAlt } from "react-icons/bi";
import { BiHide } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import Loader from '../../loader/Loader'
import { gsap } from 'gsap';

export const Login = () => {
    const [info, setInfo] = useState()
    const [loader, setLoader] = useState(false)
    const navigate = useNavigate()
    const [visibale, setVisibale] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        if (info) {
            if (info.data.success === 1) {
                localStorage.setItem("session_uid", JSON.stringify(info.data.Id))
                setLoader(false)
                window.location.href = "/"
            }
            else {
                setLoader(false)
                toast.error(info.data.message)
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [info])

    // NEW – card fade-up on mount
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardRef.current, {
                y: 40, opacity: 0, duration: 0.7, ease: 'power3.out'
            });
        });
        return () => ctx.revert();
    }, []);

    const loginSchema = Yup.object({
        phone: Yup.string().matches(/^[6-9]\d{9}$/, { message: "Please enter valid number.", excludeEmptyString: false }).required("Please enter your number"),
        password: Yup.string().required("Please enter your password")
    })

    const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues: { phone: "", password: "" },
        validationSchema: loginSchema,
        onSubmit: async (data, action) => {
            console.log(data)
            setLoader(true)
            await axios.post("http://localhost:4040/user/login", { phno: data.phone, password: data.password })
                .then(res => { setInfo(res); setLoader(false); })
                .catch(err => { console.log(err); setLoader(false); toast.error("Connection error"); })
        }
    })
    return (
        <>
            {loader && <Loader />}
            <div className='min-h-screen bg-gradient-to-br from-[#F0F9EB] to-[#F8F8F6] flex items-center justify-center px-4'>
                <div ref={cardRef} className='glass rounded-2xl shadow-2xl p-8 w-full max-w-md'>
                    <div className='flex rounded-xl w-full bg-[#F8F8F6] mb-6 overflow-hidden'>
                        <div className='w-full bg-[#5DBE3A] text-center text-white font-medium py-2.5 rounded-xl'>User</div>
                        <div onClick={() => navigate("/v_login")} className='w-full text-center py-2.5 font-medium text-[#4A4A4A] hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer'>Vendor</div>
                    </div>
                    <h2 className='text-xl font-semibold text-[#1A1A1A] mb-6'>Welcome back</h2>
                    <form onSubmit={handleSubmit} autoComplete='off' className='space-y-4'>
                        <div className='grid space-y-1.5'>
                            <label className='font-medium text-sm text-[#4A4A4A]'>Mobile No.</label>
                            <input
                                className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]'
                                placeholder='Enter your number' name='phone' value={values.phone}
                                onChange={handleChange} onBlur={handleBlur} autoComplete='off'
                            />
                            {errors.phone && touched.phone ? <p className='text-red-600 text-xs'>{errors.phone}</p> : null}
                        </div>
                        <div className='grid space-y-1.5'>
                            <label className='font-medium text-sm text-[#4A4A4A]'>Password</label>
                            <div className='flex w-full bg-white border border-[#E8E8E8] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#5DBE3A]/30 focus-within:border-[#5DBE3A] transition-all duration-200'>
                                <input
                                    className='p-2.5 w-full focus:outline-none text-[#1A1A1A] placeholder-[#8A8A8A] bg-transparent'
                                    placeholder='Enter your password' name='password' value={values.password}
                                    onChange={handleChange} onBlur={handleBlur} autoComplete='off'
                                    type={visibale ? "text" : "password"}
                                />
                                {visibale ? (
                                    <BiShowAlt className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(false)} />
                                ) : (
                                    <BiHide className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(true)} />
                                )}
                            </div>
                            {errors.password && touched.password ? <p className='text-red-600 text-xs'>{errors.password}</p> : null}
                            <span className='ml-auto text-xs font-semibold text-[#5DBE3A] cursor-pointer'>Forgot Password?</span>
                        </div>
                        <input
                            type='submit'
                            className='w-full py-2.5 text-sm rounded-lg font-semibold bg-[#5DBE3A] text-white hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer mt-2'
                            value="Login"
                        />
                    </form>
                    <div className='text-sm text-center mt-4 text-[#4A4A4A]'>
                        Don't have an account?
                        <span onClick={() => navigate('/register')} className='text-[#5DBE3A] hover:cursor-pointer font-medium ml-1'>Register</span>
                    </div>
                </div>
            </div>
        </>
    )
}