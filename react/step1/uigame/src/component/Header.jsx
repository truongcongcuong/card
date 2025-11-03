import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  // console.log("Header : " + user.username);
  return (
    <header className="flex justify-between items-center p-4 px-6 bg-black text-white">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-tight">
        <Link to="/" className="hover:text-green-400">Home</Link>
      </div>

      {/* Menu */}
      <nav className="space-x-6 hidden sm:flex">
        <Link to="/cardlist" className="hover:text-green-400">Card list</Link>
        <a href="#" className="hover:text-green-400">Help</a>
        <a href="#" className="hover:text-green-400">Download</a>
        <span className="border-l border-gray-500 h-5"></span>
        {/* <a href="#" className="hover:text-green-400">Sign up</a> */}
        {/* <a href="#" className="hover:text-green-400">Log in</a> */}
        {/* <Link to="/" className="hover:text-green-400">Home</Link> */}
        {/* <Link to="/login" className="hover:text-green-400">Login</Link> */}

        {user ? (
          <>
            <span className="text-green-300">Xin chào, {user.username}</span>
            <button onClick={logout} className="hover:text-red-400">
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link to="/signup" className="hover:text-green-400">Sign up</Link>
            <Link to="/login" className="hover:text-green-400">Login</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
