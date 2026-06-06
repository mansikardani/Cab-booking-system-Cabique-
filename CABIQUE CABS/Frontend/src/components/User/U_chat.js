import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectUser } from '../../store/services/authSlice';
import { IoArrowBack, IoSend } from 'react-icons/io5';

export const U_chat = () => {
    const { state } = useLocation()
    const navigate = useNavigate()
    const [sender_id] = useState(JSON.parse(localStorage.getItem("session_uid") ?? localStorage.getItem("session_vid")))
    const [receiver_id] = useState(state)
    const [message, setMesage] = useState("")
    const [loader, setLoader] = useState(true)
    const [data, setdata] = useState()
    const [a, setA] = useState(1)
    const chatRef = useRef()
    const inputRef = useRef()

    useEffect(() => {
        (async () => {
            const aa = { sender_id, receiver_id }
            if (localStorage.getItem("session_uid")) {
                await axios.post("http://localhost:4040/chat/getchatByUser", aa)
                    .then(res => { setdata(res.data); setLoader(false) })
                    .catch(err => console.log(err))
            } if (localStorage.getItem("session_vid")) {
                await axios.post("http://localhost:4040/chat/getchatByVender", aa)
                    .then(res => { setdata(res.data); setLoader(false) })
                    .catch(err => console.log(err))
            }
        })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    })

    useEffect(() => {
        (async () => {
            const aa = { sender_id, receiver_id }
            await axios.post("http://localhost:4040/chat/readMessage", aa)
                .then(res => { })
                .catch(err => console.log(err))
        })()
    }, [data, sender_id, receiver_id])

    const send = async (e) => {
        e.preventDefault()
        const aa = { sender_id, receiver_id, message }
        setMesage("")
        if (message) {
            await axios.post("http://localhost:4040/chat/sendMessage", aa)
                .then(res => console.log(res))
                .catch(err => console.log(err))
        }
    }

    useEffect(() => {
        if (a === 1) {
            if (data) {
                chatRef.current?.scrollIntoView({ behavior: "smooth" })
                setA(0)
            }
        }
    }, [a, data]);

    const userimg = useSelector(selectUser)

    // Determine back route
    const isVendor = !!localStorage.getItem("session_vid")
    const backRoute = isVendor ? "/v_ride_inquiry" : "/ride_inquiry"

    return (
        <>
            <div className='w-full h-full flex'>
                {loader
                    ? <div className='w-full h-full grid place-items-center'><img src={require('../../asset/animation_loh2i593_small.gif')} alt="loading" /></div>
                    : <div className='w-full' style={{ height: 'calc(100vh - 56px)' }}>
                        {/* ── Chat header bar with back button ── */}
                        <div className='bg-[#5DBE3A] h-[60px] flex items-center px-4 gap-3 shadow-md'>
                            <button
                                onClick={() => navigate(backRoute)}
                                className='flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 transition-colors shrink-0'
                                title="Go Back"
                            >
                                <IoArrowBack className='text-white text-lg' />
                            </button>
                            <img
                                className='w-9 h-9 rounded-full object-cover border-2 border-white/40'
                                src={data?.info?.profile == null ? require("../../asset/user.jpg") : data.info.profile}
                                alt="avatar"
                            />
                            <div>
                                <div className='font-semibold text-white leading-tight'>{data?.info?.firstName} {data?.info?.lastName}</div>
                                <div className='text-white/70 text-xs'>Active now</div>
                            </div>
                        </div>

                        {/* ── Messages area ── */}
                        <div className='bg-[#F3F3F1]' style={{ height: 'calc(100% - 60px - 60px)' }}>
                            <div className='h-full overflow-y-auto px-4 py-3 space-y-1'>
                                {data?.data.map((e, i) => {
                                    let yd = new Date()
                                    yd.setDate(yd.getDate() - 1);
                                    const yesterday = new Date(yd).toLocaleDateString()
                                    const lastdate = new Date(i === 0 ? "10/10/2010" : data.data[i - 1].createAt).toLocaleDateString()
                                    const date = new Date(e.createAt).toLocaleDateString()
                                    const time = new Date(e.createAt).toTimeString().slice(0, 5)
                                    return (
                                        <div key={i} className='py-0.5'>
                                            {lastdate !== date && (
                                                <div className='text-center text-xs font-semibold text-[#8A8A8A] my-2'>
                                                    {new Date().toLocaleDateString() === date ? "Today" : yesterday === date ? "Yesterday" : date}
                                                </div>
                                            )}
                                            {sender_id === e.sender_id
                                                ? /* sent */ (
                                                    <div className='flex justify-end'>
                                                        <div className='grid'>
                                                            <div className='flex items-end gap-2'>
                                                                <div className='bg-[#5DBE3A] text-white font-medium py-2 px-4 rounded-2xl rounded-tr-none max-w-xs text-sm shadow-sm'>
                                                                    {e.message}
                                                                </div>
                                                                <img className='w-6 h-6 rounded-full object-cover shrink-0' src={userimg?.profile == null ? require('../../asset/user.jpg') : userimg.profile} alt="" />
                                                            </div>
                                                            <div className='mr-8 text-right text-[10px] text-[#8A8A8A]'>{time}</div>
                                                        </div>
                                                    </div>
                                                )
                                                : /* received */ (
                                                    <div className='flex justify-start'>
                                                        <div className='grid'>
                                                            <div className='flex items-end gap-2'>
                                                                <img className='w-6 h-6 rounded-full object-cover shrink-0' src={data?.info?.profile == null ? require('../../asset/user.jpg') : data.info.profile} alt="" />
                                                                <div className='bg-white text-[#1A1A1A] font-medium py-2 px-4 rounded-2xl rounded-tl-none max-w-xs text-sm shadow-sm border border-[#E8E8E8]'>
                                                                    {e.message}
                                                                </div>
                                                            </div>
                                                            <div className='ml-8 text-[10px] text-[#8A8A8A]'>{time}</div>
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        </div>
                                    )
                                })}
                                <div ref={chatRef} />
                            </div>
                        </div>

                        {/* ── Input bar ── */}
                        {data?.canChat === false ? (
                            <div className="text-center text-gray-500 py-3 h-[60px] bg-white border-t border-[#E8E8E8]">
                                You can only chat with drivers of your booked rides.
                            </div>
                        ) : (
                            <form onSubmit={send} className='h-[60px] flex items-center gap-2 px-4 bg-white border-t border-[#E8E8E8]'>
                                <input
                                    ref={inputRef}
                                    value={message}
                                    onChange={e => setMesage(e.target.value)}
                                    className='flex-1 bg-[#F8F8F6] border border-[#E8E8E8] rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#5DBE3A]/30 focus:border-[#5DBE3A] transition-all'
                                    type='text'
                                    placeholder='Type a message…'
                                />
                                <button
                                    type='submit'
                                    className='w-10 h-10 rounded-full bg-[#5DBE3A] hover:bg-[#4CAF30] flex items-center justify-center shrink-0 transition-colors'
                                >
                                    <IoSend className='text-white text-base' />
                                </button>
                            </form>
                        )}
                    </div>
                }
            </div>
        </>
    )
}
