"use client";

import { Brush, Download, Palette, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";

type ToolbarProps = {
  color: string;
  setColor: (color: string) => void;
  brushSize: number;
  setBrushSize: (size: number) => void;
  onClear: () => void;
  onDownload: () => void;
};

const colors = [
  "#000000",
  "#ef4444",
  "#fb923c",
  "#facc15",
  "#4ade80",
  "#38bdf8",
  "#818cf8",
  "#c084fc",
  "#f472b6",
  "#ffffff",
];

export default function Toolbar({
  color,
  setColor,
  brushSize,
  setBrushSize,
  onClear,
  onDownload,
}: ToolbarProps) {
  return (
    <Card className="w-full max-w-xs sm:max-w-sm md:max-w-md shadow-md">
      <CardContent className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 p-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="h-10 w-10 sm:h-9 sm:w-9" aria-label="Select color">
              <Palette style={{ color }} />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto border-border">
            <div className="grid grid-cols-5 gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  className={`h-8 w-8 rounded-full border-2 transition-transform duration-100 ease-in-out hover:scale-110 ${
                    color === c ? "border-primary ring-2 ring-primary" : "border-border"
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="h-10 w-10 sm:h-9 sm:w-9" aria-label="Adjust brush size">
              <Brush />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-48 border-border">
            <div className="space-y-4">
              <label
                htmlFor="brush-size"
                className="text-sm font-medium"
              >
                Brush Size: {brushSize}
              </label>
              <Slider
                id="brush-size"
                min={1}
                max={50}
                step={1}
                value={[brushSize]}
                onValueChange={(value) => setBrushSize(value[0])}
              />
            </div>
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="h-8" />

        <Button variant="outline" size="icon" onClick={onClear} className="h-10 w-10 sm:h-9 sm:w-9" aria-label="Clear canvas">
          <Trash2 />
        </Button>
        <Button variant="outline" size="icon" onClick={onDownload} className="h-10 w-10 sm:h-9 sm:w-9" aria-label="Download image">
          <Download />
        </Button>
      </CardContent>
    </Card>
  );
}
