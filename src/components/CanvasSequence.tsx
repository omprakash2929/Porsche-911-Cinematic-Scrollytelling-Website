"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

const currentFrame = (index: number) =>
  `/images/sequence/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress to frame index (1 to 240)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = loadedImages;
          setLoaded(true);
          // Initial draw
          if (canvasRef.current && loadedImages[0]) {
            drawCanvas(loadedImages[0]);
          }
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const drawCanvas = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Get device pixel ratio for Retina/4K displays
    const dpr = window.devicePixelRatio || 1;

    // Set actual canvas memory size scaled by DPI
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    // Normalize context to use CSS pixels
    ctx.scale(dpr, dpr);

    // High quality smoothing for crisp rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const imgWidth = img.width || 1920;
    const imgHeight = img.height || 1080;

    // Calculate aspect ratio to fit the screen without overzooming (contain)
    const ratio = Math.min(window.innerWidth / imgWidth, window.innerHeight / imgHeight);
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;

    // Center the image
    const offsetX = (window.innerWidth - newWidth) / 2;
    const offsetY = (window.innerHeight - newHeight) / 2;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(latest) - 1));
    if (imagesRef.current[index]) {
      requestAnimationFrame(() => drawCanvas(imagesRef.current[index]));
    }
  });

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(frameIndex.get()) - 1));
      if (imagesRef.current[index]) {
        drawCanvas(imagesRef.current[index]);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameIndex]);

  return (
    <div className="fixed inset-0 w-full h-screen overflow-hidden z-0 pointer-events-none">
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-porsche-black/30 via-transparent to-porsche-black/80 pointer-events-none" />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
