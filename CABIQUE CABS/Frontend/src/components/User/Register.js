import React, { useEffect, useRef, useState } from "react";
import { BiShowAlt, BiHide } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import Loader from "../../loader/Loader";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { gsap } from "gsap";

export const Register = () => {
  const [visibale, setVisibale] = useState(false);
  const [loader, setLoader] = useState(false);
  
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const navigate = useNavigate();
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, []);

  const sendOTP = async () => {
    const email = values.email;
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address first.");
      return;
    }
    setOtpLoading(true);
    try {
      const res = await api.post('/otp/send', { identifier: email });
      if (res.data.success) {
        setOtpSent(true);
        toast.success("OTP sent to your email!");
        setResendTimer(60);
        const interval = setInterval(() => {
          setResendTimer(t => { if (t <= 1) { clearInterval(interval); return 0; } return t - 1; });
        }, 1000);
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  const verifyOTP = async () => {
    const email = values.email;
    if (otp.length !== 6) { toast.error("Enter the 6-digit OTP."); return; }
    try {
        const res = await api.post('/otp/verify', { identifier: email, otp });
        if (res.data.success) {
            setOtpVerified(true);
            toast.success("Email verified successfully!");
        } else {
            toast.error(res.data.message);
        }
    } catch {
        toast.error("OTP verification failed. Try again.");
    }
  };

  const RegisterSchema = Yup.object({
    firstName: Yup.string().min(2).required("Please enter your FirstName"),
    lastName: Yup.string().min(2).required("Please enter your lastName"),
    email: Yup.string().email().required("Please enter your Email"),
    phno: Yup.string().matches(/^[6-9]\d{9}$/, { message: "Please enter valid 10-digit Indian mobile number starting with 6-9.", excludeEmptyString: false }).min(10).max(10).required("Please enter your number"),
    password: Yup.string().min(6).required("Please enter your Password"),
    confirmpassword: Yup.string().oneOf([Yup.ref("password"), null], "Passwords must match"),
  });

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues: { firstName: "", lastName: "", email: "", phno: "", password: "", confirmpassword: "" },
    validationSchema: RegisterSchema,
    onSubmit: async (data, action) => {
      if (!otpVerified) {
        toast.error("Please verify your email with OTP before registering.");
        return;
      }
      setLoader(true);
      api
        .post("/user/register", data)
        .then((res) => {
          if (res.data.success === 1) { navigate("/login"); setLoader(false); }
          else { setLoader(false); toast.error(res.data.message); }
        })
        .catch((err) => { setLoader(false); console.log(err); toast.error("Connection error. Server may be down."); });
    },
  });

  const inputCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A] text-sm";
  const labelCls = "font-medium text-sm text-[#4A4A4A]";

  return (
    <>
      {loader && <Loader />}



      <div className="min-h-screen bg-gradient-to-br from-[#F0F9EB] to-[#F8F8F6] flex items-center justify-center px-4 py-10">
        <div ref={cardRef} className="glass rounded-2xl shadow-2xl p-8 w-full max-w-md space-y-5">
          <div className="flex rounded-xl w-full bg-[#F8F8F6] overflow-hidden mb-2">
            <div className="w-full bg-[#5DBE3A] text-center text-white font-medium py-2.5 rounded-xl">User</div>
            <div onClick={() => navigate("/v_register")} className="w-full text-center py-2.5 font-medium text-[#4A4A4A] hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer">Vendor</div>
          </div>
          <h2 className="text-xl font-semibold text-[#1A1A1A]">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="grid space-y-1.5">
                <label className={labelCls}>First Name</label>
                <input className={inputCls} placeholder="First Name" name="firstName" type="text" value={values.firstName} onBlur={handleBlur} onChange={handleChange} />
                {errors.firstName && touched.firstName ? <p className="text-red-600 text-xs">{errors.firstName}</p> : null}
              </div>
              <div className="grid space-y-1.5">
                <label className={labelCls}>Last Name</label>
                <input className={inputCls} placeholder="Last Name" name="lastName" type="text" value={values.lastName} onBlur={handleBlur} onChange={handleChange} />
                {errors.lastName && touched.lastName ? <p className="text-red-600 text-xs">{errors.lastName}</p> : null}
              </div>
            </div>
            <div className="grid space-y-1.5">
              <label className={labelCls}>Email</label>
              <input className={inputCls} placeholder="Email address" type="email" name="email" value={values.email} onBlur={handleBlur} onChange={handleChange} disabled={otpVerified} />
              {errors.email && touched.email ? <p className="text-red-600 text-xs">{errors.email}</p> : null}
            </div>
            
            {!otpVerified ? (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={sendOTP}
                      disabled={otpLoading || resendTimer > 0}
                      className="px-4 py-2 text-sm bg-[#5DBE3A] text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#4CAF30] transition-all"
                    >
                      {otpLoading ? 'Sending...' : otpSent ? (resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP') : 'Send OTP'}
                    </button>
                  </div>
                  {otpSent && (
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\\D/g, ''))}
                        placeholder="Enter 6-digit OTP"
                        className="flex-1 border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] text-center text-lg tracking-widest"
                      />
                      <button
                        type="button"
                        onClick={verifyOTP}
                        className="px-4 py-2 text-sm border border-[#5DBE3A] text-[#5DBE3A] rounded-lg hover:bg-[#5DBE3A] hover:text-white transition-all"
                      >
                        Verify
                      </button>
                    </div>
                  )}
                  {otpSent && (
                    <p className="text-xs text-[#8A8A8A]">
                      OTP sent to {values.email}. Check your inbox. Valid for 10 minutes.
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-[#5DBE3A] font-medium">
                  <span>✓</span>
                  <span>Email verified</span>
                </div>
              )}
            <div className="grid space-y-1.5">
              <label className={labelCls}>Mobile No.</label>
              <input className={inputCls} placeholder="10-digit mobile number" type="text" name="phno" value={values.phno} onBlur={handleBlur} onChange={handleChange} />
              {errors.phno && touched.phno ? <p className="text-red-600 text-xs">{errors.phno}</p> : null}
            </div>
            <div className="grid space-y-1.5">
              <label className={labelCls}>Password</label>
              <div className="flex w-full bg-white border border-[#E8E8E8] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#5DBE3A]/30 focus-within:border-[#5DBE3A] transition-all duration-200">
                <input className="p-2.5 w-full focus:outline-none text-[#1A1A1A] placeholder-[#8A8A8A] bg-transparent text-sm" placeholder="Password" name="password" type={visibale ? "text" : "password"} value={values.password} onBlur={handleBlur} onChange={handleChange} />
                {visibale ? <BiShowAlt className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(false)} /> : <BiHide className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(true)} />}
              </div>
              {errors.password && touched.password ? <p className="text-red-600 text-xs">{errors.password}</p> : null}
            </div>
            <div className="grid space-y-1.5">
              <label className={labelCls}>Confirm Password</label>
              <div className="flex w-full bg-white border border-[#E8E8E8] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#5DBE3A]/30 focus-within:border-[#5DBE3A] transition-all duration-200">
                <input className="p-2.5 w-full focus:outline-none text-[#1A1A1A] placeholder-[#8A8A8A] bg-transparent text-sm" placeholder="Confirm password" name="confirmpassword" type={visibale ? "text" : "password"} value={values.confirmpassword} onBlur={handleBlur} onChange={handleChange} />
                {visibale ? <BiShowAlt className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(false)} /> : <BiHide className="text-lg mx-3 self-center cursor-pointer text-[#8A8A8A]" onClick={() => setVisibale(true)} />}
              </div>
              {errors.confirmpassword && touched.confirmpassword ? <p className="text-red-600 text-xs">{errors.confirmpassword}</p> : null}
            </div>
            <button type="submit" className="w-full py-2.5 text-sm rounded-lg font-semibold bg-[#5DBE3A] text-white hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-2">Register</button>
          </form>
          <div className="text-sm text-center text-[#4A4A4A]">
            Already have an account?
            <span onClick={() => navigate("/login")} className="text-[#5DBE3A] hover:cursor-pointer font-medium ml-1">Login</span>
          </div>
        </div>
      </div>
    </>
  );
};
