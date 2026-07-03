import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, UtensilsCrossed, LogIn, LogOut, LayoutDashboard, User, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LoginModal from './LoginModal';

const Navbar = () => {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ferme le menu user si on clique ailleurs
  useEffect(() => {
    const handler = () => setShowUserMenu(false);
    if (showUserMenu) document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [showUserMenu]);

  const liens = [
    { path: '/', label: 'Accueil' },
    { path: '/restaurants', label: 'Restaurants' },
    { path: '/reservations', label: 'Mes Réservations' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    setMenuOuvert(false);
  };

  // URL du backend API Docs
  const backendUrl = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '') ?? 'http://localhost:3000';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || location.pathname !== '/'
            ? 'bg-stone-900 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-amber-500 p-2 rounded-full group-hover:bg-amber-400 transition-colors">
                <UtensilsCrossed className="w-6 h-6 text-stone-900" />
              </div>
              <div>
                <span className="text-amber-400 font-playfair font-bold text-xl tracking-wide leading-none block">
                  AMBIANCE
                </span>
                <span className="text-white font-inter text-xs tracking-widest uppercase">
                  Culinaire
                </span>
              </div>
            </Link>

            {/* Navigation Desktop */}
            <div className="hidden md:flex items-center gap-1">
              {liens.map((lien) => (
                <Link
                  key={lien.path}
                  to={lien.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(lien.path)
                      ? 'bg-amber-500 text-stone-900 font-semibold'
                      : 'text-gray-300 hover:text-amber-400 hover:bg-white/10'
                  }`}
                >
                  {lien.label}
                </Link>
              ))}

              {/* Dashboard lien (admins uniquement) */}
              {isAdmin && (
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    isActive('/dashboard')
                      ? 'bg-amber-500 text-stone-900 font-semibold'
                      : 'text-gray-300 hover:text-amber-400 hover:bg-white/10'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              )}

              {/* Lien Backend API Docs */}
              <a
                href={`${backendUrl}/api/docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-white/10 transition-all duration-200 flex items-center gap-1.5"
                title="Documentation API Backend"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                API Docs
              </a>

              {/* Bouton réserver */}
              <Link
                to="/restaurants"
                className="ml-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-5 py-2 rounded-full text-sm transition-all duration-200 shadow-lg hover:shadow-amber-500/30"
              >
                Réserver une table
              </Link>

              {/* Auth */}
              {isAuthenticated ? (
                <div className="relative ml-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); setShowUserMenu(!showUserMenu); }}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-full text-sm transition-all"
                  >
                    <div className="w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center text-stone-900 font-bold text-xs">
                      {user?.prenom?.[0]?.toUpperCase()}{user?.nom?.[0]?.toUpperCase()}
                    </div>
                    <span className="max-w-[80px] truncate">{user?.prenom}</span>
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-semibold text-gray-800">{user?.prenom} {user?.nom}</p>
                        <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                        <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 font-medium ${
                          isAdmin ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {user?.role}
                        </span>
                      </div>
                      {isAdmin && (
                        <Link
                          to="/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-amber-500" />
                          Dashboard Admin
                        </Link>
                      )}
                      <Link
                        to="/reservations"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User className="w-4 h-4 text-gray-400" />
                        Mes réservations
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Se déconnecter
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowLogin(true)}
                  className="ml-2 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm transition-all border border-white/20"
                >
                  <LogIn className="w-4 h-4" />
                  Connexion
                </button>
              )}
            </div>

            {/* Menu Mobile Toggle */}
            <button
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMenuOuvert(!menuOuvert)}
              aria-label="Menu"
            >
              {menuOuvert ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {menuOuvert && (
          <div className="md:hidden bg-stone-900 border-t border-white/10 px-4 py-4 space-y-2 animate-fade-in">
            {liens.map((lien) => (
              <Link
                key={lien.path}
                to={lien.path}
                onClick={() => setMenuOuvert(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive(lien.path)
                    ? 'bg-amber-500 text-stone-900 font-semibold'
                    : 'text-gray-300 hover:text-amber-400 hover:bg-white/10'
                }`}
              >
                {lien.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/dashboard"
                onClick={() => setMenuOuvert(false)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive('/dashboard')
                    ? 'bg-amber-500 text-stone-900 font-semibold'
                    : 'text-gray-300 hover:text-amber-400 hover:bg-white/10'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            )}
            <a
              href={`${backendUrl}/api/docs`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOuvert(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-white/10 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              API Docs (Backend)
            </a>
            <Link
              to="/restaurants"
              onClick={() => setMenuOuvert(false)}
              className="block w-full text-center bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-5 py-3 rounded-full text-sm transition-all mt-2"
            >
              Réserver une table
            </Link>
            {isAuthenticated ? (
              <div className="border-t border-white/10 pt-3 mt-2 space-y-1">
                <div className="px-4 py-1">
                  <p className="text-xs text-gray-400">{user?.prenom} {user?.nom}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-white/10 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setMenuOuvert(false); setShowLogin(true); }}
                className="flex items-center gap-2 w-full px-4 py-3 rounded-lg text-sm text-white bg-white/10 hover:bg-white/20 transition-all"
              >
                <LogIn className="w-4 h-4" />
                Connexion
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Login Modal */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
};

export default Navbar;
