import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Search, PlusCircle, LogIn, LogOut, PackageSearch, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex flex-shrink-0 items-center gap-2">
              <PackageSearch className="h-8 w-8 text-brand-600" />
              <span className="font-bold text-xl tracking-tight text-slate-900">ReturnIt</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1 transition-colors">
              <Search className="w-4 h-4" /> Browse
            </Link>
            
            {user ? (
              <>
                <Link to="/add-item" className="hidden sm:flex btn-primary items-center gap-1">
                  <PlusCircle className="w-4 h-4" /> Report Item
                </Link>
                <Link to="/dashboard" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1 transition-colors">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <div className="border-l border-slate-300 h-6 mx-2"></div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-500 hidden md:block">Hi, {user.name}</span>
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors">
                    <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1 transition-colors">
                  <LogIn className="w-4 h-4" /> Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
