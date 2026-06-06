import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Page_not_found = () => {
    const navigate = useNavigate()
    const id = sessionStorage.getItem("session_id")

    const aa = () => {
        if (id) {
            navigate("/admin")
        } else {
            navigate("/")
        }
    }
    return (
        <div className='fixed z-10 bg-[#F8F8F6] top-0 w-full h-screen flex flex-col items-center justify-center text-center px-4'>
            <div className='space-y-4'>
                <div className='text-[120px] font-bold text-[#5DBE3A] opacity-20 leading-none select-none'>404</div>
                <div className='text-2xl font-semibold text-[#1A1A1A] -mt-4'>Page Not Found</div>
                <div className='text-[#8A8A8A] text-sm max-w-xs mx-auto'>
                    The page you're looking for doesn't exist or has been moved.
                </div>
                <div className='pt-2'>
                    <button
                        onClick={aa}
                        className='bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 py-2.5 px-8 text-sm text-white font-semibold rounded-lg'
                    >
                        Go Home
                    </button>
                </div>
            </div>
        </div>
    )
}
