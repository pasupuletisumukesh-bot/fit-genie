'use client';

import { useEffect, useRef } from 'react';

export default function NeuralBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Configuration
        const nodeCount = isReducedMotion ? 40 : 150;
        const maxDistance = 250; 
        const mouseInteractionRadius = 350;
        const baseSpeed = isReducedMotion ? 0.15 : 0.4;
        
        let width = window.innerWidth;
        let height = window.innerHeight;
        
        canvas.width = width;
        canvas.height = height;

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', handleResize);

        let mouseX = -1000;
        let mouseY = -1000;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        const handleMouseLeave = () => {
            mouseX = -1000;
            mouseY = -1000;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseout', handleMouseLeave);

        class Node {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
            baseOpacity: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * baseSpeed;
                this.vy = (Math.random() - 0.5) * baseSpeed;
                this.radius = Math.random() * 2.5 + 1.0;
                this.baseOpacity = Math.random() * 0.4 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Soft bounce off edges
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Smooth magnetic pull
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouseInteractionRadius && !isReducedMotion) {
                    const force = (mouseInteractionRadius - dist) / mouseInteractionRadius;
                    this.x += (dx / dist) * force * 1.5;
                    this.y += (dy / dist) * force * 1.5;
                }
            }

            draw() {
                if (!ctx) return;
                
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                let opacity = this.baseOpacity;
                let currentRadius = this.radius;

                if (dist < mouseInteractionRadius) {
                    const intensity = (mouseInteractionRadius - dist) / mouseInteractionRadius;
                    opacity = Math.min(1.0, opacity + intensity * 0.8);
                    currentRadius = this.radius + (intensity * 2);
                    
                    ctx.shadowBlur = 15 * intensity;
                    ctx.shadowColor = `rgba(204, 255, 0, ${opacity})`;
                } else {
                    ctx.shadowBlur = 0;
                }

                ctx.beginPath();
                ctx.arc(this.x, this.y, currentRadius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(204, 255, 0, ${opacity})`;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const nodes: Node[] = [];
        for (let i = 0; i < nodeCount; i++) {
            nodes.push(new Node());
        }

        let animationFrameId: number;

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Update and draw nodes
            nodes.forEach(node => {
                node.update();
                node.draw();
            });

            // Draw connections
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxDistance) {
                        const opacity = (1 - dist / maxDistance) * 0.35;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(204, 255, 0, ${opacity})`;
                        ctx.lineWidth = 1.0;
                        ctx.stroke();
                    }
                }

                // Draw magnetic neural connections to mouse
                if (!isReducedMotion) {
                    const mouseDx = nodes[i].x - mouseX;
                    const mouseDy = nodes[i].y - mouseY;
                    const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);

                    if (mouseDist < mouseInteractionRadius) {
                        const opacity = (1 - mouseDist / mouseInteractionRadius) * 0.7;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(mouseX, mouseY);
                        ctx.strokeStyle = `rgba(204, 255, 0, ${opacity})`;
                        ctx.lineWidth = 2.0;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseout', handleMouseLeave);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
            style={{ opacity: 0.8 }}
        />
    );
}
