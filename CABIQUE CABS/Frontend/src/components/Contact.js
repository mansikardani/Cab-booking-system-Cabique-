import React, { useEffect, useState } from 'react'
import { CiLocationOn } from 'react-icons/ci';
import { BiMobile } from 'react-icons/bi';
import { AiOutlineMail } from 'react-icons/ai';
import axios from 'axios';
import { toast } from 'react-toastify';

export const Contact = () => {
  const [firstName, setFirstname] = useState("")
  const [lastName, setLastname] = useState("")
  const [email, setEmail] = useState("")
  const [phno, setPhon] = useState("")
  const [message, setMessage] = useState("")
  const [map, setMap] = useState(true)

  const send = async () => {
    const data = { firstName, lastName, email, phno, message }
    if (firstName && lastName && email && phno && message) {
      await axios.post("http://localhost:4040/contact/sendContact", data)
        .then(res => {
          if (res.data.success === 1) {
            toast.success(res.data.message)
            setFirstname(""); setLastname(""); setEmail(""); setPhon(""); setMessage("")
          } else {
            toast.error(res.data.message)
            setFirstname(""); setLastname(""); setEmail(""); setPhon(""); setMessage("")
          }
        })
        .catch(err => console.log(err))
    } else {
      toast.warning('Please fill all details.')
    }
  }

  useEffect(() => { setTimeout(() => setMap(false), 2000); }, [])
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }); }, []);

  const inputCls = "w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all text-[#1A1A1A] placeholder-[#8A8A8A] text-sm";

  return (
    <>
      {/* ── Hero — animated gradient ── */}
      <div className='hero-gradient relative overflow-hidden h-[260px] flex items-center justify-center'>
        <div className='blob absolute w-72 h-72 bg-[#5DBE3A] top-[-60px] right-[-40px]' />
        <div className='blob blob-2 absolute w-56 h-56 bg-[#3a8f1f] bottom-[-30px] left-[-20px]' />
        <div className='absolute inset-0 bg-black/20' />
        <div className='relative z-10 text-center'>
          <h1 className='text-white font-bold text-4xl tracking-tight'>Contact Us</h1>
          <p className='text-white/70 text-sm mt-2'>We're always happy to hear from you</p>
        </div>
      </div>

      {/* ── Info Cards ── */}
      <div className='sm:flex mt-14 mb-10 w-full max-w-5xl mx-auto sm:space-x-4 sm:space-y-0 space-y-4 justify-around p-4'>
        <div className='w-full glass rounded-2xl sm:max-w-[280px] p-6 items-center grid space-y-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300'>
          <CiLocationOn className='text-5xl mx-auto text-[#5DBE3A]' />
          <div className='text-center space-y-1'>
            <span className='text-lg font-semibold text-[#1A1A1A]'>Address</span>
            <div className='text-[#8A8A8A] text-sm'>Science City Road, Sola, Ahmedabad, Gujarat – 380060, India</div>
          </div>
        </div>
        <div className='w-full glass rounded-2xl sm:max-w-[280px] p-6 items-center grid space-y-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300'>
          <BiMobile className='text-5xl mx-auto text-[#5DBE3A]' />
          <div className='text-center space-y-1'>
            <span className='text-lg font-semibold text-[#1A1A1A]'>Mobile Number</span>
            <div className='text-[#8A8A8A] text-sm'>+91 8401395634</div>
            <div className='text-[#8A8A8A] text-sm'>+91 6359058535</div>
          </div>
        </div>
        <div className='w-full glass rounded-2xl sm:max-w-[280px] p-6 items-center grid space-y-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300'>
          <AiOutlineMail className='text-5xl mx-auto text-[#5DBE3A]' />
          <div className='text-center space-y-1'>
            <span className='text-lg font-semibold text-[#1A1A1A]'>Email</span>
            <div className='text-[#8A8A8A] text-sm'>Info@Cabique.com</div>
          </div>
        </div>
      </div>

      {/* ── Form + Map ── */}
      <div className='max-w-5xl mx-auto p-4 pb-16'>
        <div className='sm:flex gap-8'>
          <div className='sm:w-1/2 space-y-3'>
            <h2 className='text-2xl font-semibold text-[#1A1A1A] mb-4'>Send us a Message</h2>
            <div className='grid grid-cols-2 gap-3'>
              <div className='space-y-1.5'>
                <label className='font-medium text-sm text-[#4A4A4A]'>First Name</label>
                <input className={inputCls} type='text' value={firstName} onChange={e => setFirstname(e.target.value)} />
              </div>
              <div className='space-y-1.5'>
                <label className='font-medium text-sm text-[#4A4A4A]'>Last Name</label>
                <input className={inputCls} type='text' value={lastName} onChange={e => setLastname(e.target.value)} />
              </div>
            </div>
            <div className='space-y-1.5'>
              <label className='font-medium text-sm text-[#4A4A4A]'>Email</label>
              <input className={inputCls} type='email' value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className='space-y-1.5'>
              <label className='font-medium text-sm text-[#4A4A4A]'>Mobile Number</label>
              <input className={inputCls} type='text' value={phno} onChange={e => setPhon(e.target.value)} />
            </div>
            <div className='space-y-1.5'>
              <label className='font-medium text-sm text-[#4A4A4A]'>Message</label>
              <textarea className={inputCls} rows="4" value={message} onChange={e => setMessage(e.target.value)} />
            </div>
            <button onClick={send} className='w-full bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 py-2.5 rounded-xl text-white font-semibold'>
              Send Message
            </button>
          </div>

          <div className='sm:w-1/2 rounded-2xl border border-[#E8E8E8] overflow-hidden mt-6 sm:mt-9 min-h-[360px]'>
            {map ? (
              <div className='w-full h-full grid place-items-center min-h-[360px]'>
                <img className='w-24' src={require('../asset/animation_loh2i593_small.gif')} alt="loading" />
              </div>
            ) : (
              <iframe
                src="https://maps.google.com/maps?q=Science+City+Road+Ahmedabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
                title="Cabique Location"
                frameBorder={0}
                scrolling="no"
                className='w-full h-full min-h-[360px]'
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
