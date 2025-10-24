import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false); // hamburger menu state

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} shadow-sm border-b transition-colors`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>SkillMatcher AI</h1>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Intelligent Resume & Job Skill Analysis</p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-6">
            {/* Theme Toggle */}
            <div className="flex items-center space-x-3">
              <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {isDark ? 'Dark' : 'Light'}
              </span>
              <button
                onClick={toggleTheme}
                className={`relative w-14 h-7 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isDark ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transition-transform flex items-center justify-center ${
                    isDark ? 'translate-x-7' : 'translate-x-0'
                  }`}
                >
                  {isDark ? (
                    <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  )}
                </div>
              </button>
            </div>

            {/* Navigation Links */}
            <Link
              to="/"
              className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              to="/features"
              className={`${isDark ? 'text-blue-500 hover:text-white' : 'text-blue-700 hover:text-blue-900'} font-semibold transition-colors`}
              onClick={closeMenu}
            >
              Features
            </Link>
            <Link
              to="/mock-interview"
              className={`${isDark ? 'text-blue-500 hover:text-white' : 'text-blue-700 hover:text-blue-900'} font-semibold transition-colors`}
              onClick={closeMenu}
            >
              Mock Interview
            </Link>
            <a
              href="#about"
              className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
            >
              About
            </a>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Sign In
            </button>
          </nav>

          {/* Hamburger - mobile */}
          <button
            className="md:hidden flex flex-col gap-1"
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-300 rounded-md"></span>
            <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-300 rounded-md"></span>
            <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-300 rounded-md"></span>
          </button>

          {/* Dropdown menu */}
          {menuOpen && (
            <div className="md:hidden absolute right-4 top-16 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-xl ring-1 ring-black ring-opacity-5">
              <nav className="flex flex-col p-2 space-y-1">
                <Link
                  to="/"
                  className="block px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={closeMenu}
                >
                  Home
                </Link>
                <Link
                  to="/features"
                  className="block px-3 py-2 rounded-md text-blue-700 dark:text-blue-400 font-semibold hover:bg-blue-600 hover:text-white"
                  onClick={closeMenu}
                >
                  Features
                </Link>
                <Link
                  to="/mock-interview"
                  className="block px-3 py-2 rounded-md text-blue-700 dark:text-blue-400 font-semibold hover:bg-blue-600 hover:text-white"
                  onClick={closeMenu}
                >
                  Mock Interview
                </Link>
                <a
                  href="#about"
                  className="block px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={closeMenu}
                >
                  About
                </a>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
