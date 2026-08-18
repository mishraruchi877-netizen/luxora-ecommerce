import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { userContext } from '../context/UserContext';
import avatar from '/avatar.png';
import Switcher from './Switcher';

export default function Header() {
  const [showLinks, setShowLinks] = useState(false);

  const { isLoggedIn } = useContext(userContext);

  const isUserLoggedIn =
    isLoggedIn === 'true' || isLoggedIn === true;

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl lg:text-3xl font-bold tracking-[0.15em] text-gray-900 dark:text-white"
          >
            LUXORA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">

            <Link
              to="/"
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
            >
              Home
            </Link>

            <Link
              to="/cart"
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
            >
              Cart
            </Link>

            <Link
              to="/wishlist"
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
            >
              Wishlist
            </Link>

            {isUserLoggedIn ? (
              <Link
                to="/profile"
                className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
              >
                <img
                  src={avatar}
                  alt="profile"
                  className="w-9 h-9 rounded-full object-cover"
                />
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-2 rounded-full text-sm font-semibold hover:opacity-80 transition"
              >
                Login
              </Link>
            )}

            <Switcher />

          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowLinks(!showLinks)}
            className="lg:hidden text-sm font-semibold text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-full"
          >
            {showLinks ? 'Close' : 'Menu'}
          </button>

        </div>

        {/* Mobile Navigation */}
        {showLinks && (
          <nav className="lg:hidden pb-5 flex flex-col gap-4 border-t border-gray-200 dark:border-gray-700 pt-4">

            <Link
              to="/"
              onClick={() => setShowLinks(false)}
              className="text-gray-800 dark:text-white font-medium"
            >
              Home
            </Link>

            <Link
              to="/cart"
              onClick={() => setShowLinks(false)}
              className="text-gray-800 dark:text-white font-medium"
            >
              Cart
            </Link>

            <Link
              to="/wishlist"
              onClick={() => setShowLinks(false)}
              className="text-gray-800 dark:text-white font-medium"
            >
              Wishlist
            </Link>

            {isUserLoggedIn ? (
              <Link
                to="/profile"
                onClick={() => setShowLinks(false)}
                className="text-gray-800 dark:text-white font-medium"
              >
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setShowLinks(false)}
                className="text-gray-800 dark:text-white font-medium"
              >
                Login
              </Link>
            )}

            <div className="pt-2">
              <Switcher />
            </div>

          </nav>
        )}

      </div>

    </header>
  );
}