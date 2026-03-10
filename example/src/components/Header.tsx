import { Link, useLocation } from 'react-router-dom';
import { Car, Search, PlusCircle, User, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header data-cmp="Header" className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-app px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:scale-105 transition-transform">
            <Car size={24} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
            GoTogether
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/find" 
            className={`flex items-center space-x-1.5 text-sm font-medium transition-colors hover:text-primary ${
              isActive('/find') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <Search size={18} />
            <span>找车/找人</span>
          </Link>
          <Link 
            to="/offer" 
            className={`flex items-center space-x-1.5 text-sm font-medium transition-colors hover:text-primary ${
              isActive('/offer') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <PlusCircle size={18} />
            <span>发布行程</span>
          </Link>
        </nav>

        {/* User Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Link 
            to="/profile"
            className="flex items-center space-x-2 text-sm font-medium text-foreground hover:bg-secondary px-3 py-2 rounded-full transition-colors"
          >
            <div className="bg-primary/10 p-1.5 rounded-full">
              <User size={18} className="text-primary" />
            </div>
            <span>我的账户</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border p-4 shadow-custom">
          <div className="flex flex-col space-y-4">
            <Link 
              to="/find" 
              className="flex items-center space-x-2 px-4 py-3 rounded-lg hover:bg-secondary"
              onClick={() => setIsMenuOpen(false)}
            >
              <Search size={20} />
              <span>找车/找人</span>
            </Link>
            <Link 
              to="/offer" 
              className="flex items-center space-x-2 px-4 py-3 rounded-lg hover:bg-secondary"
              onClick={() => setIsMenuOpen(false)}
            >
              <PlusCircle size={20} />
              <span>发布行程</span>
            </Link>
            <Link 
              to="/profile"
              className="flex items-center space-x-2 px-4 py-3 rounded-lg hover:bg-secondary"
              onClick={() => setIsMenuOpen(false)}
            >
              <User size={20} />
              <span>我的账户</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}