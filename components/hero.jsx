"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { useEffect, useRef } from "react";

    
const HeroSection = () => {

  const imageRef = useRef()

  useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100; 

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      }else{
        imageElement.classList.remove("scrolled");
      }
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="pb-20 px-4 pt-32">
        <div className="container mx-auto text-center">
            <h1 className="text-5xl md:text-8xl lg:text-[75px] pb-6
            gradient-title bg-gradient-to-r from-[#blue] to-[#purple] text-blue-900
            font-extrabold tracking-tighter pr-2 pb-2 bg-clip-text">Manage Your Finances<br />With Intelligence</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">An AI Powered Financial Management platform that help
            you track your expenses, set budgets, and achieve your financial goals.</p>
            <div className="flex justify-center space-x-4 hover:space-x-6">
                <Link href="/dashboard">
                <Button size='lg' className='px-8'>Get Started</Button>
                </Link>
                <Link href="/#video"> 
                <Button size='lg' variant='outline' className='px-8'>Watch Video</Button>
                </Link>
            </div>

            <div className="hero-image-wrapper">
                <div className="hero-image " ref={imageRef}>
                    <Image src="/banner.jpeg" alt="Dashbord Preview" width={1000} height={720} 
                    className="rounded-lg shadow-2xl border mx-auto" priority/>
                </div>
            </div>
        </div>


      
    </div>
  )
}

export default HeroSection
