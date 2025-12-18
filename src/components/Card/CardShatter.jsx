import React, { useEffect, useRef } from "react";

export const CardShatter = ({ x, y, width, height, onComplete }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const particles = [];
    const particleCount = 20;

    // 創建碎片
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: x + width / 2,
        y: y + height / 2,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 3, // 向上偏移
        size: Math.random() * 15 + 5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
        alpha: 1,
        color: `hsl(${Math.random() * 60 + 180}, 70%, ${
          Math.random() * 30 + 50
        }%)`,
      });
    }

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let allDead = true;

      particles.forEach((particle) => {
        if (particle.alpha > 0) {
          allDead = false;

          // 更新位置
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += 0.3; // 重力
          particle.rotation += particle.rotationSpeed;
          particle.alpha -= 0.02;

          // 繪製碎片
          ctx.save();
          ctx.translate(particle.x, particle.y);
          ctx.rotate(particle.rotation);
          ctx.globalAlpha = particle.alpha;
          ctx.fillStyle = particle.color;
          ctx.fillRect(
            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size
          );
          ctx.restore();
        }
      });

      if (allDead) {
        cancelAnimationFrame(animationId);
        if (onComplete) onComplete();
      } else {
        animationId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [x, y, width, height, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      width={window.innerWidth}
      height={window.innerHeight}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
};
