"use client";

// page.tsx - This is where we control the celebration button and the big coin
import React, { useState, useRef } from 'react';
import CoinCelebration from './_components/coin-celebration'
import { motion } from 'framer-motion';

export const COIN_IMG = 'https://cdn-icons-png.magnific.com/512/1490/1490832.png'

export default function Demo(props) {
  // This helpsd us know if coins are currently flying
  const [isCelebrating, setIsCelebrating] = useState(false);
  // This helps us remember where the big coin is on the screen
  const targetRef = useRef(null);

  // When someone clicks the button, start the celebration!
  const handleClick = () => {
    if (!isCelebrating) {
      setIsCelebrating(true);
    }
  };

  // When all coins finish flying, we can celebrate again
  const handleComplete = () => {
    setIsCelebrating(false);
  };

  // This makes the big coin bounce three times
  const pulseAnimation = {
    scale: [1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2, 1, 1.2], // Normal size -> Bigger -> Normal size (3 times)
    transition: {
      duration: 0.093,
      repeat: 3,
      repeatType: "mirror",
      times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9], // When each bounce happens
      ease: "easeInOut", // Makes the movement smooth
      delay: 1.5 // Waits for flying coins to arrive
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900">
      <div className="h-16">
        {/* This is the big coin at the top that bounces */}
        <motion.img
          ref={targetRef}
          className="coin-bar size-16 object-contain"
          src={COIN_IMG}
          // style={{ transform: 'translateX(-50%)' }}
          animate={isCelebrating ? pulseAnimation : { scale: 1 }}
        />
      </div>
      {/* This is the button that starts the celebration */}
      <button
        className="celebrate-btn"
        onClick={handleClick}
        disabled={isCelebrating}
      >
        {isCelebrating ? 'Celebrating...' : 'Celebrate!'}

        <CoinCelebration
          isActive={isCelebrating}
          totalParticles={155}
          animatedCount={150}
          targetRef={targetRef}
          onComplete={handleComplete}
        />
      </button>
    </div>
  );
}