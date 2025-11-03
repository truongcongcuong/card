import React from "react";
import "../../css/GameBoard.css";

export default function GameBoard() {
    return (
        <div className="game-table">
            {/* Opponent Area */}
            <h1>Opponent</h1>
            <div className="player-area rotated">
                <div className="life">Life</div>
                <div className="main-zone">
                    <div className="character-area">Character Area</div>
                    <div className="cost-area">Cost Area</div>
                </div>
                <div className="side-zone">
                    <div className="trash">Trash</div>
                    <div className="deck">Deck</div>
                    <div className="leader">Leader</div>
                    <div className="stage">Stage</div>
                </div>
            </div>

            {/* Player Area */}
            <div className="player-area">
                <div className="life">Life</div>
                <div className="main-zone">
                    <div className="character-area">Character Area</div>
                    <div className="cost-area">Cost Area</div>
                </div>
                <div className="side-zone">
                    <div className="trash">Trash</div>
                    <div className="deck">Deck</div>
                    <div className="leader">Leader</div>
                    <div className="stage">Stage</div>
                </div>
            </div>
            <h1>Player</h1>
        </div>
    );
}
