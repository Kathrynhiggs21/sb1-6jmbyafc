import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Brain, UserCircle, Users, Menu, X, Calendar, BookOpen, MessageSquare, CheckCircle, FileText, Search, Bell, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AnxietyCenterLogo } from './logos/LogoSystem';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Group Support', path: '/community', icon: Users },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Journal', path: '/journal', icon: MessageSquare },
    { name: 'Resources', path: '/reference', icon: BookOpen },
    { name: 'Goals', path: '/goals', icon: CheckCircle },
    { name: 'Files', path: '/chat', icon: FileText },
  ];

  const handleSignOut = () => {
    signOut();
    setUserMenuOpen(false);
  };

  // Check if user is admin
  const isAdmin = session?.profile?.role === 'admin';

  // Navigate to external website when logo is clicked
  const handleLogoClick = () => {
    window.open('https://theanxietycenter.com', '_blank');
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 shadow-sm py-4'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div onClick={handleLogoClick} className="flex items-center cursor-pointer">
              <AnxietyCenterLogo size="small" type="full" className="h-10" />
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex ml-10 space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  } transition-colors`}
                >
                  <item.icon className="h-5 w-5 mr-1" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {session.user ? (
              <>
                {/* Search Button */}
                <button className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-gray-100">
                  <Search className="h-5 w-5" />
                </button>
                
                {/* Notifications */}
                <button className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-gray-100 relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                
                {/* User Profile Menu */}
                <div className="relative">
                  <button 
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="relative flex items-center focus:outline-none"
                  >
                    <div className="h-8 w-8 rounded-full overflow-hidden">
                      <img 
                        src={session.profile?.avatar_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </button>
                  
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{session.profile?.full_name || 'User'}</p>
                        <p className="text-xs text-gray-500 truncate">{session.user.email}</p>
                      </div>
                      
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setUserMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <UserCircle className="h-4 w-4 mr-2 text-gray-500" />
                        Your Profile
                      </button>
                      
                      {isAdmin && (
                        <button
                          onClick={() => {
                            navigate('/admin/invites');
                            setUserMenuOpen(false);
                          }}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          Invite Management
                        </button>
                      )}
                      
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setUserMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <Settings className="h-4 w-4 mr-2 text-gray-500" />
                        Account Settings
                      </button>
                      
                      <div className="border-t border-gray-100"></div>
                      
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <button 
                onClick={() => navigate('/signin')}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserCircle className="h-5 w-5" />
                <span>Sign In</span>
              </button>
            )}
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-gray-100">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center w-full px-3 py-2 text-base font-medium rounded-md ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  } transition-colors`}
                >
                  <item.icon className="h-5 w-5 mr-2" />
                  <span>{item.name}</span>
                </button>
              ))}
              
              {!session.user ? (
                <button 
                  onClick={() => {
                    navigate('/signin');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full px-3 py-2 mt-4 text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <UserCircle className="h-5 w-5 mr-2" />
                  <span>Sign In</span>
                </button>
              ) : (
                <button 
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full px-3 py-2 mt-4 text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}