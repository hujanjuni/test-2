
import React, { useEffect, useRef } from 'react';

const BlackholeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 1000;
    
    class Particle {
      x: number;
      y: number;
      z: number;
      size: number;
      speed: number;
      angle: number;
      dist: number;

      constructor(width: number, height: number) {
        this.angle = Math.random() * Math.PI * 2;
        this.dist = Math.random() * (Math.max(width, height) * 0.5);
        this.x = Math.cos(this.angle) * this.dist;
        this.y = Math.sin(this.angle) * this.dist;
        this.z = Math.random() * 2;
        this.size = Math.random() * 1.5 + 0.5;
        this.speed = (Math.random() * 0.002 + 0.001) * (1 + this.dist / 500);
      }

      update(width: number, height: number) {
        this.angle += this.speed;
        // Gravitational pull toward center
        this.dist -= 0.1;
        if (this.dist < 5) {
          this.dist = Math.random() * (Math.max(width, height) * 0.6);
        }
        
        this.x = Math.cos(this.angle) * this.dist;
        this.y = Math.sin(this.angle) * this.dist;
      }

      draw(ctx: CanvasRenderingContext2D, centerX: number, centerY: number) {
        const opacity = Math.min(1, this.dist / 100);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.6})`;
        ctx.beginPath();
        ctx.arc(centerX + this.x, centerY + this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const render = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw black hole core
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 150);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
      gradient.addColorStop(0.2, 'rgba(0, 0, 0, 0.9)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 300, 0, Math.PI * 2);
      ctx.fill();

      particles.forEach(p => {
        p.update(canvas.width, canvas.height);
        p.draw(ctx, centerX, centerY);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    resize();
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

export default BlackholeBackground;
