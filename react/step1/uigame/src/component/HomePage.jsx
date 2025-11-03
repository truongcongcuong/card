import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const HomePage = () => {

  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePlay = async (e) => {
    if (user) {
      navigate("/play")
    } else {
      navigate("/login")
    }
  }


  return (
    // <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 text-white">
    // <div className="min-h-screen bg-gradient-to-br from-yellow-00 via-green-400 to-blue-500">
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-green-400 to-blue-500 text-white">


      <main className="flex flex-col items-center justify-center text-center py-32 px-4">
        <h1 className="text-5xl font-bold mb-4">Game for everyone.</h1>
        <p className="text-lg mb-6">Millions of cards. No credit card needed.</p>
        <button type="submit" onClick={handlePlay} className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full">
          PLAY NOW
        </button>
      </main>
    </div>
  );
};

export default HomePage;
