import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { resetStory } from '../../Slices/storySlice';
import { useContext } from 'react';
import UserContext from '../../Context/UserContext';

const MobileMenu = ({ isOpen, closeMenu }) => {
  const dispatch = useDispatch();
  const { isLoggedIn, user, handleLogout } = useContext(UserContext);

  if (!isOpen) return null;

  return (
    <ul className="flex flex-col gap-4 px-6 py-4 bg-white shadow-md xl:hidden animate-in slide-in-from-top duration-300 z-50">
      <li><Link to="/" onClick={closeMenu}>Home</Link></li>
      {isLoggedIn ? (
        <>
          <li><Link to="/account" onClick={closeMenu}>Account</Link></li>
          <li><Link to="/stories" onClick={closeMenu}>Stories</Link></li>
          {user?.role === "admin" && (
            <li><Link to="/users-list" onClick={closeMenu}>Users</Link></li>
          )}
          <li>
            <button
              onClick={() => {
                handleLogout();
                dispatch(resetStory());
                closeMenu();
              }}
              className="rounded-lg px-4 py-2 font-semibold bg-red-400 text-white"
              aria-label="Logout"
            >
              Logout
            </button>
          </li>
        </>
      ) : (
        <>
          <li><Link to="/impact" onClick={closeMenu}>Impact</Link></li>
          <li><Link to="/subscription" onClick={closeMenu}>Subscription</Link></li>
          <li><Link to="/login" onClick={closeMenu}>Login</Link></li>
          <li>
            <Link to="/register" onClick={closeMenu}>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white">
                Get Started
              </button>
            </Link>
          </li>
        </>
      )}
    </ul>
  );
};

export default MobileMenu;