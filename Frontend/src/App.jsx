import React, { useEffect, useState } from 'react'
import { HeroSection } from './HeroSection'
import { CeremonySection } from './CeremonySection'
import { Timeline } from './Timeline'
import { DressCode } from './DressCode'
import { GiftSection } from './GiftSection'
import { Countdown } from './Countdown'
import { ConfirmationSection } from './ConfirmationSection'
import "./App.css"
import { CalenderSetion } from './CalenderSetion'
import OpeningCard from './OpeningCard'
export const App = () => {

const [isMobile, setIsMobile] = useState(window.innerWidth < 500);

useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 500);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isMobile) {
    return (
      <div className="desktopBlock">
        <h1>Open on Mobile</h1>
        <p>This invitation is designed only for mobile devices.</p>
      </div>
    );
  }

  return (
<div className="app">
      {/* <HeroSection /> */}
      <OpeningCard/>
      <CeremonySection/>
     
      {/* <DressCode /> */}
      <CalenderSetion/>
      <Timeline />
      
       <GiftSection />
       <Countdown />
      <ConfirmationSection/>
    </div>
  )
}
