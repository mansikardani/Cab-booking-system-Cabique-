import React, { useEffect, useRef } from "react";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const sectionsRef = useRef(null);

  useEffect(() => {
    // 👇️ scroll to top on page load
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  // NEW – GSAP scroll animations
  useEffect(() => {
    ScrollTrigger.refresh();
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero-text',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.2, immediateRender: false }
      );
      gsap.fromTo('.about-main-heading',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', immediateRender: false,
          scrollTrigger: { trigger: '.about-main-heading', start: 'top 85%', once: true } }
      );
      gsap.fromTo('.how-card',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', immediateRender: false,
          scrollTrigger: { trigger: '.how-it-works', start: 'top 85%', once: true } }
      );
    }, sectionsRef);
    return () => { ctx.revert(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <div ref={sectionsRef}>
      {/* Hero — animated gradient, matches Home */}
      <div className='hero-gradient relative overflow-hidden h-[260px] flex items-center justify-center'>
        <div className='blob absolute w-72 h-72 bg-[#5DBE3A] top-[-60px] left-[-40px]' />
        <div className='blob blob-2 absolute w-56 h-56 bg-[#3a8f1f] bottom-[-30px] right-[-20px]' />
        <div className='absolute inset-0 bg-black/20' />
        <span className='about-hero-text relative z-10 text-white font-bold text-4xl tracking-tight'>About Us</span>
      </div>

      <div className="w-full max-w-6xl mx-auto space-x-4 space-y-4 justify-around p-6">
        <h1 className="about-main-heading text-3xl font-bold text-[#1A1A1A]">Trusted Cab Services in India</h1>
        <div className="sm:flex sm:flex-row-reverse grid place-items-center">
          <div></div>
          <div className="flex place-items-center">
            <img
              className="w-full max-w-md"
              src={require("../asset/Group 4.png")}
              alt="about"
            />
          </div>
          <div className="bg-[#5DBE3A] hidden sm:flex w-1 mx-4 h-52 rounded-full"></div>
          <div className="w-full border-l-4 border-[#5DBE3A] pl-6">
            <div className="space-y-4">
              <p className="text-[#726d6d]">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more-or-less
                normal distribution of letters, as opposed to using 'Content
                here, content here', making it look like readable English. Many
                desktop publishing packages and web page editors now use Lorem
                Ipsum as their default model text, and a search for 'lorem
                ipsum' will uncover many web sites still in their infancy.
              </p>
              <button className="bg-[#5DBE3A] hover:bg-[#4CAF30] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 px-4 py-2 font-medium rounded-lg text-white">
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${require("../asset/group-50.png")})` }}
        className="w-full bg-cover h-[300px] max-w-6xl mx-auto my-10"
      ></div>

      <div className="my-8 text-center how-it-works">
        <div className="text-2xl font-semibold text-[#1A1A1A]">How It Works</div>
        <div className="mx-auto h-[3px] rounded-md w-16 bg-[#5DBE3A] mt-2"></div>
      </div>
      <div className="sm:flex w-full max-w-6xl mx-auto sm:space-x-4 sm:space-y-0 space-y-4 justify-around p-4">
        <div className="how-card w-full glass rounded-xl sm:max-w-[300px] p-6 items-center grid space-y-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="bg-[#5DBE3A] rounded-full max-w-max p-3 mx-auto">
            <img src={require("../asset/touch.png")} alt="book" />
          </div>
          <span className="text-center text-lg font-bold text-[#1A1A1A]">Book In Just 2 Taps</span>
          <div className="text-[#726d6d] text-center text-sm">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </div>
        </div>
        <div className="how-card w-full glass rounded-xl sm:max-w-[300px] p-6 items-center grid space-y-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="bg-[#5DBE3A] rounded-full max-w-max p-3 mx-auto">
            <img src={require("../asset/truck.png")} alt="driver" />
          </div>
          <span className="text-center text-lg font-bold text-[#1A1A1A]">Get a Driver</span>
          <div className="text-[#726d6d] text-center text-sm">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </div>
        </div>
      </div>
      <div className="sm:flex w-full max-w-6xl mx-auto sm:space-x-4 sm:space-y-0 space-y-4 justify-around p-4 pb-12">
        <div className="how-card w-full glass rounded-xl sm:max-w-[300px] p-6 items-center grid space-y-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="bg-[#5DBE3A] rounded-full max-w-max p-3 mx-auto">
            <img src={require("../asset/location.png")} alt="track" />
          </div>
          <span className="text-center text-lg font-bold text-[#1A1A1A]">Track Your Driver</span>
          <div className="text-[#726d6d] text-center text-sm">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </div>
        </div>
        <div className="how-card w-full glass rounded-xl sm:max-w-[300px] p-6 items-center grid space-y-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="bg-[#5DBE3A] rounded-full max-w-max p-3 mx-auto">
            <img className="w-20" src={require("../asset/home.png")} alt="arrive" />
          </div>
          <span className="text-center text-lg font-bold text-[#1A1A1A]">Arrive Safely</span>
          <div className="text-[#726d6d] text-center text-sm">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </div>
        </div>
      </div>
    </div>
  );
};
