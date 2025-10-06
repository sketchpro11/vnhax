"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

type CanvasProps = {
  color: string;
  brushSize: number;
};

export type CanvasHandle = {
  clearCanvas: () => void;
  downloadCanvas: () => void;
};

const Canvas = forwardRef<CanvasHandle, CanvasProps>(({ color, brushSize }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    // To prevent quality loss on HDPI displays
    const dpi = window.devicePixelRatio || 1;

    const setCanvasSize = () => {
        const { width, height } = parent.getBoundingClientRect();
        canvas.width = width * dpi;
        canvas.height = height * dpi;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const context = canvas.getContext("2d");
        if (context) {
            context.scale(dpi, dpi);
            context.lineCap = "round";
            context.lineJoin = "round";
            context.strokeStyle = color;
            context.lineWidth = brushSize;
            contextRef.current = context;
        }
    };

    setCanvasSize();
    
    const resizeObserver = new ResizeObserver(setCanvasSize);
    resizeObserver.observe(parent);

    return () => {
      resizeObserver.unobserve(parent);
    };
  }, [color, brushSize]);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = brushSize;
    }
  }, [color, brushSize]);

  const getCoords = (event: MouseEvent | TouchEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();

    if (event instanceof MouseEvent) {
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    if (event instanceof TouchEvent && event.touches[0]) {
      return { x: event.touches[0].clientX - rect.left, y: event.touches[0].clientY - rect.top };
    }
    return null;
  };

  const startDrawing = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    const coords = getCoords(event);
    if (!coords || !contextRef.current) return;
    contextRef.current.beginPath();
    contextRef.current.moveTo(coords.x, coords.y);
    isDrawing.current = true;
  };

  const draw = (event: MouseEvent | TouchEvent) => {
    if (!isDrawing.current) return;
    event.preventDefault();
    const coords = getCoords(event);
    if (!coords || !contextRef.current) return;
    contextRef.current.lineTo(coords.x, coords.y);
    contextRef.current.stroke();
  };

  const stopDrawing = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    if (contextRef.current) {
      contextRef.current.closePath();
    }
    isDrawing.current = false;
  };

  useImperativeHandle(ref, () => ({
    clearCanvas: () => {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      if (canvas && context) {
        context.clearRect(0, 0, canvas.width, canvas.height);
      }
    },
    downloadCanvas: () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const link = document.createElement("a");
        link.download = "blank-canvas-drawing.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      }
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
      className="h-full w-full"
      aria-label="Drawing Canvas"
    />
  );
});

Canvas.displayName = "Canvas";
export default Canvas;
