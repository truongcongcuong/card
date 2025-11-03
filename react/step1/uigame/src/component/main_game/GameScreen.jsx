// src/components/game/GameScreen.jsx
import React from "react";
import GameBoard from "./Board";


export default function GameScreen() {
  return (
    <div className="flex flex-col h-full">
      <h1 className="text-2xl font-bold text-center mb-2">INGAME</h1>

      {/* khung 8-2 */}
      <div className="grid grid-cols-1 md:grid-cols-10 gap-4 flex-1 overflow-hidden">
        <div className="md:col-span-8 bg-transparent rounded-xl overflow-auto">
          <GameBoard />
        </div>

        <div className="md:col-span-2 bg-emerald-200/70 rounded-xl p-3 overflow-auto">
          <div className="font-semibold mb-2">Log</div>
        </div>
      </div>
    </div>
  );
}
