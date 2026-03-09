"use client";

import { useEffect, useRef } from "react";
import styles from "./HeroParticles.module.css";

interface Particle {
  x: number;
  y: number;
  size: number;
  baseX: number;
  baseY: number;
  density: number;
  color: string;
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particlesArray: Particle[] = [];
    const colors = ["rgba(255, 255, 255, 0.8)", "rgba(167, 139, 250, 0.8)", "rgba(99, 102, 241, 0.8)"];

    // Use a ref for mouse position to avoid state closures in requestAnimationFrame
    const mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      radius: 150
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to canvas
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleResize = () => {
      // Re-initialize particles to span entirely over the new screen width
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    function init() {
      particlesArray = [];
      const numberOfParticles = (canvas!.width * canvas!.height) / 9000;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = (Math.random() * 2) + 0.5;
        const x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        const y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        const color = colors[Math.floor(Math.random() * colors.length)];
        const density = (Math.random() * 30) + 1;
        
        particlesArray.push({
          x,
          y,
          size,
          color,
          baseX: x,
          baseY: y,
          density
        });
      }
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesArray.length; i++) {
        const p = particlesArray[i];

        // Interaction logic
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const maxDistance = mouse.radius;
        const force = (maxDistance - distance) / maxDistance;
        const directionX = forceDirectionX * force * p.density;
        const directionY = forceDirectionY * force * p.density;

        if (distance < mouse.radius) {
          p.x -= directionX;
          p.y -= directionY;
        } else {
          if (p.x !== p.baseX) {
            const tempDx = p.x - p.baseX;
            p.x -= tempDx / 10;
          }
          if (p.y !== p.baseY) {
            const tempDy = p.y - p.baseY;
            p.y -= tempDy / 10;
          }
        }

        // Draw Particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = p.color;
        ctx.fill();
        
        // Draw Connecting Lines
        for(let j = i; j < particlesArray.length; j++) {
            const dx = p.x - particlesArray[j].x;
            const dy = p.y - particlesArray[j].y;
            const linkDistance = Math.sqrt(dx * dx + dy * dy);

            if(linkDistance < 80) { // Links particles that are close
                ctx.beginPath();
                ctx.strokeStyle = p.color.replace('0.8', `${1 - linkDistance/80}`);
                ctx.lineWidth = 0.5;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
      }
    }

    init();
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className={styles.particlesContainer}>
      <canvas ref={canvasRef} className={styles.particlesCanvas}></canvas>
    </div>
  );
}
