import { Link } from 'react-router-dom';
import { GrFavorite } from "react-icons/gr";

const DesktopMenu = ({ isLoggedIn, user, handleLogout }) => (
  <ul className="hidden xl:flex gap-6 font-semibold text-base items-center">
    <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all">
      <Link to="/">Home</Link>
    </li>
    <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all">
      <Link to="/impact">Impact</Link>
    </li>
    {isLoggedIn ? (
      <>
        <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/account">Account</Link></li>
        <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/stories">Stories</Link></li>
        {user?.role === 'admin' && (
          <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/users-list">Users</Link></li>
        )}
        <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/faq">FAQ</Link></li>
        <li className="hover:scale-120 text-red-500 text-2xl p-2 rounded-md transition-all"><Link to="/favorites"><GrFavorite /></Link></li>
        <li>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg font-semibold bg-red-500 text-white hover:scale-105 transition-transform"
          >
            Logout
          </button>
        </li>
      </>
    ) : (
      <>
        
        <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/subscription">Subscription</Link></li>
        <li className="hover:bg-cyan-500 hover:text-white p-2 rounded-md transition-all"><Link to="/login">Login</Link></li>
        <li>
          <Link to="/register">
            <span className="px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:scale-105 transition-transform">
              Get Started
            </span>
          </Link>
        </li>
      </>
    )}
  </ul>
);

export default DesktopMenu;