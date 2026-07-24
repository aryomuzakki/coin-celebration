// Import necessary dependencies from React and Framer Motion
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { COIN_IMG } from '../page.tsx'

// Main component that handles the coin celebration animation
// Props:
// - isActive: controls when the animation starts
// - totalParticles: total number of coins to show
// - animatedCount: number of coins that will be animated
// - onComplete: callback function when animation ends
// - targetRef: reference to the target coin where particles will collect
const CoinCelebration = ({ isActive, totalParticles = 35, animatedCount = 30, onComplete, targetRef }) => {
  // State to control visibility of the celebration overlay
  const [isVisible, setIsVisible] = useState(false);
  // State to store the target position where coins will collect
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });
  // State to ensure animation only runs once per activation
  const [hasAnimated, setHasAnimated] = useState(false);

  // Effect to calculate and update the target position
  useEffect(() => {
    // Function to calculate where coins should fly to
    const updateTargetPosition = () => {
      if (targetRef?.current) {
        // Get the target element's position and size
        const rect = targetRef.current.getBoundingClientRect();
        // Calculate the center of the viewport
        const viewportCenter = {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };

        // Set position relative to viewport center with offset adjustments
        setTargetPosition({
          x: rect.left + (rect.width / 2) - viewportCenter.x - 20,
          y: rect.top + (rect.height / 2) - viewportCenter.y - 30
        });
      }
    };

    // Only update position when animation is active
    if (isActive) {
      updateTargetPosition();
      // Update position if window is resized
      window.addEventListener('resize', updateTargetPosition);
      // Cleanup listener when component unmounts or animation ends
      return () => window.removeEventListener('resize', updateTargetPosition);
    }
  }, [targetRef, isActive]);

  // Function to generate random positions for the explosion effect
  const getRandomPosition = () => {
    const angle = Math.random() * Math.PI * 2; // Random angle in radians
    const radius = Math.random() * 200 + 50;   // Random distance from center
    return {
      x: Math.cos(angle) * radius, // Convert polar to cartesian coordinates
      y: Math.sin(angle) * radius
    };
  };

  // Create array of particle objects with their properties
  const particles = Array.from({ length: totalParticles }, (_, index) => ({
    id: index,
    isAnimated: index < animatedCount,
    initialDelay: index * 0.015, // Stagger the start of each particle
    explosionPos: getRandomPosition()
  }));

  // Effect to handle the animation sequence
  useEffect(() => {
    if (isActive && !isVisible && !hasAnimated) {
      setIsVisible(true);
      setHasAnimated(true);

      const flightTime = 5500; // Time for particles to reach target (in ms)
      
      // Scale up target when particles arrive
      setTimeout(() => {
        // if (targetRef.current) {
        //   targetRef.current.style.transition = 'transform 0.3s ease-out';
        //   targetRef.current.style.transform = 'scale(1.2)';
          
        //   // Scale back down after brief delay
        //   setTimeout(() => {
        //     targetRef.current.style.transform = 'scale(1)';
        //   }, 300);
        // }
      }, flightTime);

      // Cleanup and reset states after animation
      setTimeout(() => {
        onComplete?.();
        setIsVisible(false);
        setHasAnimated(false);
      }, flightTime + 300);
    }
  }, [isActive, isVisible, onComplete, targetRef, hasAnimated]);

  // Don't render anything if not active
  if (!isActive) return null;

  return (
    <>
      {/* Dark overlay background */}
      <motion.div
        className="fixed inset-0 bg-black/90 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 0.9 : 0 }}
        transition={{ duration: 0.2 }}
      />
      {/* Container for all particle animations */}
      <div className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ scale: 0, x: 0, y: 0 }}
            animate={isVisible ? {
              scale: [0, 1, 0.3],         // Start small -> grow -> shrink
              x: [0, particle.explosionPos.x, targetPosition.x], // Center -> explode -> target
              y: [0, particle.explosionPos.y, targetPosition.y],
              rotate: [0, 360, 720]       // Spin twice during flight
            } : {}}
            transition={{
              duration: 1.5,              // Total animation duration
              delay: particle.initialDelay, // Staggered start
              ease: ["circOut", "easeInOut"] // Smooth movement
            }}
            style={{
              position: 'absolute',
              width: 40,
              height: 40,
              transform: 'translate(-50%, -50%)', // Center the particle
              left: '50%',
              top: '50%'
            }}
          >
            {/* Individual coin image */}
            <img
              src={COIN_IMG}
              alt="coin"
              className="coin-img w-full h-full object-contain"
            />
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default CoinCelebration;