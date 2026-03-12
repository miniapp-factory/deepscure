"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

const fruits = ["Apple", "Banana", "Cherry", "Lemon"];
const fruitImages: Record<string, string> = {
  Apple: "/apple.png",
  Banana: "/banana.png",
  Cherry: "/cherry.png",
  Lemon: "/lemon.png",
};

export default function SlotMachine() {
  const [grid, setGrid] = useState<string[][]>(Array.from({ length: 3 }, () => Array(3).fill("")));
  const [spinning, setSpinning] = useState(false);
  const [win, setWin] = useState<string | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWin(null);
    const interval = setInterval(() => {
      setGrid((prev) => {
        const newGrid = prev.map((col) => {
          const newCol = [...col];
          newCol.pop();
          newCol.unshift(fruits[Math.floor(Math.random() * fruits.length)]);
          return newCol;
        });
        return newGrid;
      });
    }, 100);
    setTimeout(() => {
      clearInterval(interval);
      setSpinning(false);
      checkWin();
    }, 2000);
  };

  const checkWin = () => {
    // Check rows
    for (let r = 0; r < 3; r++) {
      const row = [grid[0][r], grid[1][r], grid[2][r]];
      if (row.every((f) => f === row[0] && f)) {
        setWin(row[0]);
        return;
      }
    }
    // Check columns
    for (let c = 0; c < 3; c++) {
      const col = grid[c];
      if (col.every((f) => f === col[0] && f)) {
        setWin(col[0]);
        return;
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {grid.map((col, ci) =>
          col.map((fruit, ri) => (
            <div key={`${ci}-${ri}`} className="w-16 h-16 flex items-center justify-center border rounded">
              {fruit && (
                <img src={fruitImages[fruit]} alt={fruit} className="w-12 h-12" />
              )}
            </div>
          ))
        )}
      </div>
      <Button onClick={spin} disabled={spinning}>
        {spinning ? "Spinning..." : "Spin"}
      </Button>
      {win && (
        <div className="mt-4 text-center">
          <p className="text-xl font-semibold">You win with {win}s!</p>
          <Share text={`I just won with ${win}s on the Fruit Slot Machine! ${url}`} />
        </div>
      )}
    </div>
  );
}
