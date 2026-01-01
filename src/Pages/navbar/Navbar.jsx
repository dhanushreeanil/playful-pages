import { useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { FiMenu, FiX } from 'react-icons/fi';
import { fetchStories, resetStory } from '../../Slices/storySlice';
import UserContext from '../../Context/UserContext';
import logo from '../../assets/logo.png';
import MobileMenu from './MobileMenu';
import DesktopMenu from './DesktopMenu';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const { isLoggedIn, user, handleLogout } = useContext(UserContext);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      dispatch(fetchStories());
    }
  }, [dispatch]);

  return (
    <header className="flex justify-between items-center px-2 py-4 text-cyan-600 md:px-32 bg-white drop-shadow-md">
      <div className="text-3xl font-bold px-6 mx-4 hover:scale-110 transition-all flex gap-1 justify-center items-center">
        <img src={logo} alt="logo" width="50" height="50" />
        <span className="text-transparent px-2 bg-clip-text bg-gradient-to-r from-violet-500 to-pink-500">
          Playful Pages
        </span>
      </div>

      {/* Mobile Toggle */}
      <button
        className="xl:hidden text-3xl text-cyan-600 p-2"
        aria-label="Toggle mobile menu"
        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
      >
        {isMobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      <DesktopMenu
        isLoggedIn={isLoggedIn}
        user={user}
        handleLogout={() => {
          handleLogout();
          dispatch(resetStory());
        }}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        closeMenu={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
};

export default Navbar;