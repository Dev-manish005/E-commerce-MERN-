import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FiShoppingCart } from 'react-icons/fi';

const Logo = ({ className = '' }) => {
  const logoRef = useRef(null);
  const cartRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Animate cart icon on load
    gsap.from(cartRef.current, {
      rotation: -10,
      x: -20,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
    });

    // Animate text on load
    gsap.from(textRef.current, {
      x: 20,
      opacity: 0,
      duration: 0.6,
      delay: 0.2,
      ease: 'power3.out',
    });
  }, []);

  const handleHover = () => {
    // Cart bounce animation on hover
    gsap.to(cartRef.current, {
      y: -5,
      duration: 0.3,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
    });

    // Color pulse on text
    gsap.to(textRef.current, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
    });
  };

  return (
    <div
      ref={logoRef}
      className={`flex items-center gap-2 cursor-pointer ${className}`}
      onMouseEnter={handleHover}
    >
      <div
        ref={cartRef}
        className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg"
      >
        <FiShoppingCart className="text-white text-2xl" />
      </div>
      <div ref={textRef}>
        <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Cartopia
        </span>
      </div>
    </div>
  );
};

export default Logo;
