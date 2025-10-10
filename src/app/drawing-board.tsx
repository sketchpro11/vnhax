"use client";

import { useRef, useState } from "react";
import Canvas, { type CanvasHandle } from "@/components/canvas";
import Toolbar from "@/components/toolbar";

export default function DrawingBoard() {
  const [color, setColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(5);
  const canvasRef = useRef<CanvasHandle>(null);

  const handleClear = () => {
    canvasRef.current?.clearCanvas();
  };

  const handleDownload = () => {
    canvasRef.current?.downloadCanvas();
  };

  return (
    <div className="flex h-full w-full flex-col items-center gap-2 sm:gap-4 p-2 sm:p-4">
      <div className="flex-grow w-full h-full rounded-lg border border-border bg-white shadow-lg overflow-hidden">
        <Canvas ref={canvasRef} color={color} brushSize={brushSize} />
      </div>
      <Toolbar
        color={color}
        setColor={setColor}
        brushSize={brushSize}
        setBrushSize={setBrushSize}
        onClear={handleClear}
        onDownload={handleDownload}
      />
    </div>
  );
}
