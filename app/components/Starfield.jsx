'use client';
import React, { useRef, useEffect } from 'react';

const Starfield = () => {
    const canvasRef = useRef(null);

    const [stars, setStars] = React.useState([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const generatedStars = [];
        const starCount = 100;

        for (let i = 0; i < starCount; i++) {
            generatedStars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.2,
                opacity: Math.random() * 0.5,
                speed: Math.random() * 0.02 + 0.005,
            });
        }
        setStars(generatedStars);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ffffff';

            generatedStars.forEach((star) => {
                star.opacity += star.speed;
                if (star.opacity > 0.8 || star.opacity < 0.1) {
                    star.speed = -star.speed;
                }

                ctx.globalAlpha = star.opacity;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();

                star.y -= 0.05;
                if (star.y < 0) star.y = canvas.height;
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none opacity-30"
        />
    );
};

export default Starfield;
