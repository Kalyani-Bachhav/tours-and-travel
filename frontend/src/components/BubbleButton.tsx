import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface BubbleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  containerClassName?: string;
}

export const BubbleButton: React.FC<BubbleButtonProps> = ({ 
  children, 
  className = '', 
  containerClassName = '',
  ...props 
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const circlesTopLeft = useRef<(HTMLSpanElement | null)[]>([]);
  const circlesBottomRight = useRef<(HTMLSpanElement | null)[]>([]);
  const effectButton = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({ paused: true });

    const tlTopLeft = gsap.timeline();
    tlTopLeft.set(circlesTopLeft.current, { x: 0, y: 0, rotation: -45 });
    
    tlTopLeft.to(circlesTopLeft.current, { duration: 1.2, x: -25, y: -25, scaleY: 2, ease: 'power2.out' });
    tlTopLeft.to(circlesTopLeft.current[0], { duration: 0.1, scale: 0.2, x: '+=6', y: '-=2' });
    tlTopLeft.to(circlesTopLeft.current[1], { duration: 0.1, scaleX: 1, scaleY: 0.8, x: '-=10', y: '-=7' }, '-=0.1');
    tlTopLeft.to(circlesTopLeft.current[2], { duration: 0.1, scale: 0.2, x: '-=15', y: '+=6' }, '-=0.1');
    tlTopLeft.to(circlesTopLeft.current[0], { duration: 1, scale: 0, x: '-=5', y: '-=15', opacity: 0 });
    tlTopLeft.to(circlesTopLeft.current[1], { duration: 1, scaleX: 0.4, scaleY: 0.4, x: '-=10', y: '-=10', opacity: 0 }, '-=1');
    tlTopLeft.to(circlesTopLeft.current[2], { duration: 1, scale: 0, x: '-=15', y: '+=5', opacity: 0 }, '-=1');

    const tlBottomRight = gsap.timeline();
    tlBottomRight.set(circlesBottomRight.current, { x: 0, y: 0, rotation: 45 });
    
    tlBottomRight.to(circlesBottomRight.current, { duration: 1.1, x: 30, y: 30, ease: 'power2.out' });
    tlBottomRight.to(circlesBottomRight.current[0], { duration: 0.1, scale: 0.2, x: '-=6', y: '+=3' });
    tlBottomRight.to(circlesBottomRight.current[1], { duration: 0.1, scale: 0.8, x: '+=7', y: '+=3' }, '-=0.1');
    tlBottomRight.to(circlesBottomRight.current[2], { duration: 0.1, scale: 0.2, x: '+=15', y: '-=6' }, '-=0.2');
    tlBottomRight.to(circlesBottomRight.current[0], { duration: 1, scale: 0, x: '+=5', y: '+=15', opacity: 0 });
    tlBottomRight.to(circlesBottomRight.current[1], { duration: 1, scale: 0.4, x: '+=7', y: '+=7', opacity: 0 }, '-=1');
    tlBottomRight.to(circlesBottomRight.current[2], { duration: 1, scale: 0, x: '+=15', y: '-=5', opacity: 0 }, '-=1');

    tl.add(tlTopLeft);
    tl.to(effectButton.current, { duration: 0.8, scaleY: 1.1 }, 0.1);
    tl.add(tlBottomRight, 0.2);
    tl.to(effectButton.current, { duration: 1.8, scale: 1, ease: 'back.out(1.7)' }, 1.2);

    tl.timeScale(2.6);
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    if (tlRef.current && !props.disabled) {
      tlRef.current.restart();
    }
  };

  return (
    <span 
      className={`button--bubble__container ${containerClassName}`} 
      onMouseEnter={handleMouseEnter} 
      ref={containerRef}
    >
      <button className={`button--bubble ${className}`} {...props}>
        {children}
      </button>
      <span className="button--bubble__effect-container">
        <span className="circle top-left" ref={el => { circlesTopLeft.current[0] = el; }}></span>
        <span className="circle top-left" ref={el => { circlesTopLeft.current[1] = el; }}></span>
        <span className="circle top-left" ref={el => { circlesTopLeft.current[2] = el; }}></span>
        <span className="effect-button" ref={effectButton}></span>
        <span className="circle bottom-right" ref={el => { circlesBottomRight.current[0] = el; }}></span>
        <span className="circle bottom-right" ref={el => { circlesBottomRight.current[1] = el; }}></span>
        <span className="circle bottom-right" ref={el => { circlesBottomRight.current[2] = el; }}></span>
      </span>
    </span>
  );
};
