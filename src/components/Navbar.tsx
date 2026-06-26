import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, ShieldCheck, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { NAV_LINKS } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-white/80 dark:bg-aa-navy/90 border-slate-200 dark:border-aa-navy-light backdrop-blur-md sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <ShieldCheck className="h-8 w-8 text-aa-blue" />
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              AA2000 <span className="text-aa-blue font-bold">Security</span>
            </span>
          </Link>

          {/* Desktop Nav Links & Toggles */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-600 dark:text-aa-slate hover:text-aa-cyan dark:hover:text-aa-cyan transition-colors duration-300 font-bold text-sm"
              >
                {link.name}
              </Link>
            ))}

            <Link to="/redeem" className="btn-primary px-4 py-2 rounded-xl bg-aa-blue text-white hover:bg-aa-blue-dark transition-colors shadow-md shadow-aa-blue/20 font-bold text-sm">
              Redeem Code
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-aa-slate hover:text-aa-cyan dark:hover:text-aa-cyan transition-all duration-300 active:scale-90 relative overflow-hidden cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Sun className="h-5 w-5 text-amber-500 animate-scale-in" />
              ) : (
                <Moon className="h-5 w-5 text-aa-cyan animate-scale-in" />
              )}
            </button>

            {/* Cart Button */}
            <Link to="/cart" className="relative w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-aa-slate hover:text-aa-cyan dark:hover:text-aa-cyan transition-all duration-300 active:scale-90">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-aa-slate hover:text-aa-cyan dark:hover:text-aa-cyan transition-all duration-300 active:scale-90 relative overflow-hidden"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Sun className="h-5 w-5 text-amber-500 animate-scale-in" />
              ) : (
                <Moon className="h-5 w-5 text-aa-cyan animate-scale-in" />
              )}
            </button>

            {/* Mobile Cart */}
            <Link to="/cart" className="relative w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-aa-slate hover:text-aa-cyan dark:hover:text-aa-cyan transition-all duration-300">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Hamburger Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 dark:text-aa-slate hover:text-slate-900 dark:hover:text-white focus:outline-none w-10 h-10 rounded-xl bg-slate-150 dark:bg-white/5 flex items-center justify-center transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-aa-navy border-b border-slate-200 dark:border-aa-navy-light overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-base font-bold text-slate-600 dark:text-aa-slate hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/redeem"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3.5 mt-4 text-center rounded-2xl bg-aa-blue text-white font-black shadow-lg shadow-aa-blue/20"
              >
                Redeem Code
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
