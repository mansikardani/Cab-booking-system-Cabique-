import React, { useEffect, useRef, useState } from 'react'
import { CiLocationOn } from 'react-icons/ci';
import { AiOutlineMail } from 'react-icons/ai';
import { BsTelephone } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { gujaratCities } from '../utils/gujaratCities';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Popular Indian cities for autocomplete
const CITIES = gujaratCities;

// Car images for showcase
const carImages = [
    { src: require('../asset/car/BMW X5.png'),   name: 'BMW X5',    tag: 'Premium' },
    { src: require('../asset/car/Maruti Suzuki Ertiga.png'),  name: 'Ertiga',    tag: 'Family' },
    { src: require('../asset/car/Toyota Fortuner.png'), name: 'Fortuner',   tag: 'SUV' },
    { src: require('../asset/car/Audi A6.png'),  name: 'Audi A6',    tag: 'Luxury' },
    { src: require('../asset/car/Mercedes-benz.png'),    name: 'Mercedes Benz',      tag: 'Premium' },
];

export const Home = () => {
    const [from, setFrom] = useState('')
    const [to, setTo] = useState('')
    const [fromOpen, setFromOpen] = useState(false)
    const [toOpen, setToOpen] = useState(false)
    const [date, setDate] = useState('')
    const [formatdate, setFormatdate] = useState("select Date")
    const [firstName, setFirstname] = useState()
    const [lastName, setLastname] = useState()
    const [email, setEmail] = useState()
    const [phno, setPhon] = useState()
    const [message, setMessage] = useState()
    const [activeCarIdx, setActiveCarIdx] = useState(0)
    const navigate = useNavigate()

    // GSAP refs
    const featuresRef = useRef(null);
    const carsRef = useRef(null);
    const aboutRef = useRef(null);
    const contactRef = useRef(null);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        if (date) { setFormatdate(date) }
    }, [date])

    // Auto-cycle car showcase
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveCarIdx(i => (i + 1) % carImages.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    // GSAP scroll animations
    useEffect(() => {
        ScrollTrigger.refresh();
        const ctx = gsap.context(() => {
            gsap.fromTo('.hero-content',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.15, immediateRender: false }
            );
            gsap.fromTo('.feature-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out', immediateRender: false,
                  scrollTrigger: { trigger: featuresRef.current, start: 'top 85%', once: true } }
            );
            gsap.fromTo('.car-card',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.09, ease: 'power2.out', immediateRender: false,
                  scrollTrigger: { trigger: carsRef.current, start: 'top 85%', once: true } }
            );
            gsap.fromTo('.about-text',
                { x: -40, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', immediateRender: false,
                  scrollTrigger: { trigger: aboutRef.current, start: 'top 80%', once: true } }
            );
            gsap.fromTo('.about-image',
                { x: 40, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', immediateRender: false,
                  scrollTrigger: { trigger: aboutRef.current, start: 'top 80%', once: true } }
            );
            gsap.fromTo('.contact-heading',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', immediateRender: false,
                  scrollTrigger: { trigger: contactRef.current, start: 'top 85%', once: true } }
            );
        });
        return () => { ctx.revert(); ScrollTrigger.getAll().forEach(t => t.kill()); };
    }, []);

    const minDate = () => new Date().toISOString().split('T')[0];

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
            toast.warning('Please Enter the valid details.')
        }
    }

    const search = (e) => {
        e.preventDefault()
        const cleanFrom = from.trim().replace(/^./, (c)=>c.toUpperCase());
        const cleanTo = to.trim().replace(/^./, (c)=>c.toUpperCase());
        
        if (!CITIES.includes(cleanFrom) || !CITIES.includes(cleanTo)) {
            toast.warning('We currently operate only within Cabique approved Gujarat cities.');
            return;
        }

        const data = { from: cleanFrom.toLowerCase(), to: cleanTo.toLowerCase(), formatdate }
        console.log(data)
        navigate(`/cab_search/${cleanFrom.toLowerCase()}/${cleanTo.toLowerCase()}`, { state: { data, date } })
    }

    const filteredFromCities = CITIES.filter(c => c.toLowerCase().includes(from.toLowerCase()));
    const filteredToCities = CITIES.filter(c => c.toLowerCase().includes(to.toLowerCase()));

    const vendor = JSON.parse(localStorage.getItem('session_vid'))

    return (
        <div>
            {/* ══ HERO – animated dark gradient, no static image ══ */}
            <div className='relative hero-gradient overflow-hidden' style={{ minHeight: '520px' }}>
                {/* Animated blobs */}
                <div className='blob absolute w-96 h-96 bg-[#5DBE3A] top-[-80px] left-[-60px]' />
                <div className='blob blob-2 absolute w-80 h-80 bg-[#3a8f1f] top-20 right-[-40px]' />
                <div className='blob blob-3 absolute w-64 h-64 bg-[#2d7a14] bottom-[-40px] left-1/2' />

                {/* Glass overlay */}
                <div className='absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30' />

                {/* Hero copy & search form */}
                <div className='relative z-10 flex flex-col items-center justify-center h-full px-4 py-16 text-center'>
                    <div className='hero-content w-full max-w-3xl'>
                        <div className='inline-block bg-white/10 border border-white/20 text-white/80 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5'>
                            Trusted Cab Services · Gujarat, India
                        </div>
                        <h1 className='text-5xl sm:text-6xl font-bold text-white leading-tight mb-4'>
                            Ride with <span className='text-[#5DBE3A]'>Cabique</span>
                        </h1>
                        <p className='text-white/70 text-lg mb-10'>
                            Affordable, safe, and reliable intercity cab bookings across India.
                        </p>

                        {!vendor && (
                            <form onSubmit={search} className='w-full rounded-2xl grid md:flex mx-auto max-w-4xl p-4 glass shadow-2xl ring-1 ring-white/10 gap-3'>
                                
                                {/* Custom FROM Dropdown */}
                                <div className='relative w-full'>
                                    <input required value={from} 
                                        onChange={e => { setFrom(e.target.value); setFromOpen(true); }}
                                        onFocus={() => setFromOpen(true)}
                                        onBlur={() => setTimeout(() => setFromOpen(false), 200)}
                                        className='p-3 px-4 w-full rounded-xl bg-white/90 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/50 transition-all text-[#1A1A1A] placeholder-[#8A8A8A]'
                                        type='text' placeholder='🚩 Leaving From' autoComplete='off' 
                                    />
                                    {fromOpen && filteredFromCities.length > 0 && (
                                        <div
                                            className='absolute z-50 w-full mt-1 bg-white border border-[#E8E8E8] rounded-xl shadow-lg max-h-48 overflow-y-auto animate-fade-in'
                                            style={{ overscrollBehavior: 'contain' }}
                                            onWheel={e => {
                                                const el = e.currentTarget;
                                                const scrollingDown = e.deltaY > 0;
                                                const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
                                                const atTop = el.scrollTop <= 0;
                                                if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
                                                    e.stopPropagation();
                                                }
                                            }}
                                        >
                                            {filteredFromCities.map(c => (
                                                <div key={c} onMouseDown={() => { setFrom(c); setFromOpen(false); }}
                                                     className='px-4 py-2 hover:bg-[#F0F9EB] cursor-pointer text-left text-[#1A1A1A] transition-colors'>
                                                    {c}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Custom TO Dropdown */}
                                <div className='relative w-full'>
                                    <input required value={to} 
                                        onChange={e => { setTo(e.target.value); setToOpen(true); }}
                                        onFocus={() => setToOpen(true)}
                                        onBlur={() => setTimeout(() => setToOpen(false), 200)}
                                        className='p-3 px-4 w-full rounded-xl bg-white/90 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/50 transition-all text-[#1A1A1A] placeholder-[#8A8A8A]'
                                        type='text' placeholder='📍 Going To' autoComplete='off' 
                                    />
                                    {toOpen && filteredToCities.length > 0 && (
                                        <div
                                            className='absolute z-50 w-full mt-1 bg-white border border-[#E8E8E8] rounded-xl shadow-lg max-h-48 overflow-y-auto animate-fade-in'
                                            style={{ overscrollBehavior: 'contain' }}
                                            onWheel={e => {
                                                const el = e.currentTarget;
                                                const scrollingDown = e.deltaY > 0;
                                                const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
                                                const atTop = el.scrollTop <= 0;
                                                if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
                                                    e.stopPropagation();
                                                }
                                            }}
                                        >
                                            {filteredToCities.map(c => (
                                                <div key={c} onMouseDown={() => { setTo(c); setToOpen(false); }}
                                                     className='px-4 py-2 hover:bg-[#F0F9EB] cursor-pointer text-left text-[#1A1A1A] transition-colors'>
                                                    {c}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <input required value={date} onChange={e => setDate(e.target.value)} name='date'
                                    className='p-3 px-4 w-full rounded-xl bg-white/90 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/50 transition-all text-[#1A1A1A] mt-1 md:mt-0'
                                    type='date' min={minDate()} />
                                    
                                <button className='bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 rounded-xl py-3 px-6 w-full md:w-auto font-semibold text-white whitespace-nowrap mt-1 md:mt-0'>
                                    Search Rides
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* ═ ═  Feature Cards ═ ═  */}
            <div ref={featuresRef} className='sm:flex mt-20 mb-10 w-full max-w-6xl mx-auto sm:space-x-4 sm:space-y-0 space-y-4 justify-around p-4'>
                {[
                    { icon: '💰', title: 'Low Prices, Always', desc: 'Get the best cab fares across all intercity routes. No surge pricing, no hidden charges.' },
                    { icon: '🛡️', title: 'Verified Drivers', desc: 'All our vendor-drivers are fully verified with valid licence and vehicle documents.' },
                    { icon: '📍', title: 'Live Route Tracking', desc: 'Stay informed with real-time ride status from pickup to drop.' },
                ].map((f, i) => (
                    <div key={i} className='feature-card w-full glass rounded-2xl shadow-lg sm:max-w-[300px] p-6 items-center grid space-y-3 hover:-translate-y-2 hover:shadow-xl transition-all duration-300'>
                        <div className='text-4xl text-center'>{f.icon}</div>
                        <span className='text-center font-semibold text-[#1A1A1A]'>{f.title}</span>
                        <div className='text-[#726d6d] text-sm text-center'>{f.desc}</div>
                    </div>
                ))}
            </div>

            {/* ══ Car Showcase ══ */}
            <section ref={carsRef} className='w-full max-w-6xl mx-auto px-4 py-12'>
                <div className='text-center mb-8'>
                    <span className='text-xs font-semibold uppercase tracking-widest text-[#5DBE3A]'>Our Fleet</span>
                    <h2 className='text-3xl font-bold text-[#1A1A1A] mt-1'>Vehicles Available for You</h2>
                </div>
                {/* Big preview */}
                <div className='relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0f2017] to-[#1a3a18] h-72 mb-5 flex items-center justify-center'>
                    <div className='blob absolute w-72 h-72 bg-[#5DBE3A] opacity-10 left-0 top-0' />
                    {carImages.map((car, i) => (
                        <img key={i} src={car.src} alt={car.name}
                            className='absolute w-full h-full object-contain p-6 transition-all duration-700'
                            style={{ opacity: i === activeCarIdx ? 1 : 0, transform: i === activeCarIdx ? 'scale(1)' : 'scale(0.95)' }}
                        />
                    ))}
                    <div className='absolute bottom-4 right-6 glass rounded-full px-4 py-1.5 text-white text-sm font-semibold border border-white/20'>
                        {carImages[activeCarIdx].tag} · {carImages[activeCarIdx].name}
                    </div>
                </div>
                {/* Thumbnails */}
                <div className='flex gap-3 justify-center flex-wrap'>
                    {carImages.map((car, i) => (
                        <div key={i}
                            onClick={() => setActiveCarIdx(i)}
                            className={`car-card cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 w-28 h-20 flex items-center bg-[#F0F9EB] ${i === activeCarIdx ? 'border-[#5DBE3A] scale-105 shadow-lg' : 'border-transparent hover:border-[#5DBE3A]/40'}`}
                        >
                            <img src={car.src} alt={car.name} className='w-full h-full object-contain p-1' />
                        </div>
                    ))}
                </div>
            </section>

            {/* ══ About Section ══ */}
            <div ref={aboutRef} className='w-full max-w-6xl mx-auto space-y-4 justify-around p-4'>
                <h1 className='text-3xl font-bold text-[#1A1A1A]'>About Us</h1>
                <div className='sm:flex sm:flex-row-reverse grid place-items-center gap-8'>
                    <div className='about-image flex place-items-center'>
                        <img className='w-full max-w-md rounded-2xl' src={require('../asset/Group 4.png')} alt="about" />
                    </div>
                    <div className='bg-[#5DBE3A] hidden sm:flex w-1 mx-2 h-52 rounded-full' />
                    <div className='about-text w-full border-l-4 border-[#5DBE3A] pl-6'>
                        <div className='space-y-4'>
                            <p className='text-[#726d6d]'>
                                Cabique Cabs is your trusted intercity travel partner across Gujarat and India.
                                We connect passengers with verified local drivers for safe, affordable, and comfortable journey experience.
                                Whether it's a solo trip or a family ride, Cabique makes every journey smooth and stress-free.
                            </p>
                            <button onClick={() => navigate('/about')} className='bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 px-4 py-2 font-medium rounded-lg text-white'>
                                Read More
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ══ Safety Banner ══ */}
            <div className='bg-[#5DBE3A] my-10 w-full sm:flex sm:flex-row-reverse sm:p-10 place-items-center'>
                <div className='sm:w-1/2 flex justify-center'>
                    <img className='w-full max-w-sm' src={require('../asset/scamDetective-653544b71d88f51797db 1 (1) 1.png')} alt="safety" />
                </div>
                <div className='sm:w-1/2 p-10 space-y-4'>
                    <h2 className='text-white text-2xl font-medium'>Help us keep you safe from scams</h2>
                    <p className='text-white text-sm'>
                        Cabique only works with verified, background-checked drivers. We encourage riders to book only through the official platform.
                        If you suspect fraud, contact our support immediately.
                    </p>
                    <button className='border-2 py-1.5 px-6 rounded-lg border-white text-white hover:bg-white hover:text-[#5DBE3A] transition-all duration-200'>
                        Learn More
                    </button>
                </div>
            </div>

            {/* ══ Contact Section ══ */}
            <div ref={contactRef} className='my-20 max-w-6xl mx-auto p-4 space-y-16'>
                <div className='text-center contact-heading'>
                    <h2 className='text-4xl font-semibold text-[#1A1A1A]'>Get in Touch</h2>
                    <p className='text-[#8A8A8A] mt-2'>We're here 24×7 — reach out anytime.</p>
                </div>
                <div className='w-full sm:space-x-10 lg:space-x-20 sm:flex justify-around'>
                    <div className='sm:w-1/2 space-y-3'>
                        <div className='md:flex w-full md:space-x-3'>
                            <div className='grid space-y-2 w-full'>
                                <label className='font-medium text-sm text-[#4A4A4A]'>First Name</label>
                                <input className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]' type='text' value={firstName} onChange={e => setFirstname(e.target.value)} />
                            </div>
                            <div className='grid space-y-2 w-full'>
                                <label className='font-medium text-sm text-[#4A4A4A]'>Last Name</label>
                                <input className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]' type='text' value={lastName} onChange={e => setLastname(e.target.value)} />
                            </div>
                        </div>
                        <div className='grid w-full space-y-2'>
                            <label className='font-medium text-sm text-[#4A4A4A]'>Email</label>
                            <input type='email' className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]' value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <div className='grid w-full space-y-2'>
                            <label className='font-medium text-sm text-[#4A4A4A]'>Mobile Number</label>
                            <input type='text' className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]' value={phno} onChange={e => setPhon(e.target.value)} />
                        </div>
                        <div className='grid w-full space-y-2'>
                            <label className='font-medium text-sm text-[#4A4A4A]'>Message</label>
                            <textarea className='w-full bg-white border border-[#E8E8E8] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all duration-200 text-[#1A1A1A] placeholder-[#8A8A8A]' rows="3" value={message} onChange={e => setMessage(e.target.value)} />
                        </div>
                        <div className='text-center'>
                            <button onClick={send} className='bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 my-5 py-2 px-8 rounded-lg text-white text-sm font-semibold'>Send Message</button>
                        </div>
                    </div>
                    <div className='sm:w-1/2 space-y-5'>
                        <p className='text-[#726d6d]'>
                            Reach out to us for bookings, driver onboarding, partnership queries, or any help you need. Our team at Cabique is always ready to assist.
                        </p>
                        <div className='flex space-x-4 items-start'>
                            <CiLocationOn className='h-10 w-12 text-[#5DBE3A] shrink-0' />
                            <div className='text-[#726d6d]'>Science City Road, Sola, Ahmedabad, Gujarat – 380060, India</div>
                        </div>
                        <div className='flex space-x-4 items-center'>
                            <AiOutlineMail className='h-6 w-6 text-[#5DBE3A]' />
                            <div className='text-[#726d6d]'>Info@Cabique.com</div>
                        </div>
                        <div className='flex space-x-4 items-center'>
                            <BsTelephone className='h-5 w-5 text-[#5DBE3A]' />
                            <div className='text-[#726d6d]'>+91 8401395634</div>
                        </div>
                        <div className='flex space-x-4 items-center'>
                            <BsTelephone className='h-5 w-5 text-[#5DBE3A]' />
                            <div className='text-[#726d6d]'>+91 6359058535</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}