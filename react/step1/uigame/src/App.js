import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import HomePage from "./component/HomePage";
import LoginPage from "./component/Login";
import SignupPage from "./component/Signup";
import CardListPage from "./component/CardListPage";
import MainPage from "./component/main_game/MainPage";
import GameScreen from "./component/main_game/GameScreen";

function App() {
  return (
    <Router>
      {/* <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 text-white">
     */}
      <div className="min-h-screen relative bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 text-white">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/cardlist" element={<CardListPage />} />
          <Route path="/play" element={<MainPage />} />
          <Route path="/ingame" element={<GameScreen />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
