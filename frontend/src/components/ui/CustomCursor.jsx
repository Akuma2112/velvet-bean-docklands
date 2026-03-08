import { useEffect, useState, useRef } from 'react';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const trailRef = useRef([]);
  const trailCanvasRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      // Add to trail
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 1
      });
      
      // Keep trail limited
      if (trailRef.current.length > 20) {
        trailRef.current.shift();
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleHoverStart = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover]')) {
        setIsHovering(true);
      }
    };

    const handleHoverEnd = (e) => {
      if (!e.target.closest('a, button, [data-cursor-hover]')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleHoverStart);
    document.addEventListener('mouseout', handleHoverEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
    };
  }, []);

  // Trail animation loop
  useEffect(() => {
    const canvas = trailCanvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      trailRef.current.forEach((point, index) => {
        point.alpha -= 0.05;
        if (point.alpha > 0) {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 3 + index * 0.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 129, 58, ${point.alpha * 0.5})`;
          ctx.fill();
        }
      });
      
      // Remove faded points
      trailRef.current = trailRef.current.filter(p => p.alpha > 0);
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hide on mobile/touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
        data-testid="cursor-trail"
      />
      <div
        className={`fixed pointer-events-none z-[9999] transition-transform duration-150 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
        }}
        data-testid="custom-cursor"
      >
        {/* Coffee Bean Shape */}
        <svg
          width={isHovering ? 28 : 20}
          height={isHovering ? 28 : 20}
          viewBox="0 0 24 24"
          fill="none"
          className="transition-all duration-200"
        >
          <ellipse
            cx="12"
            cy="12"
            rx="8"
            ry="10"
            fill="#2c1a0e"
            stroke="#c8813a"
            strokeWidth="2"
          />
          <path
            d="M12 4 C10 8, 10 16, 12 20"
            stroke="#c8813a"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
    </>
  );
};
