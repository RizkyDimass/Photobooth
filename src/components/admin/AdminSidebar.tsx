import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { BowDecoration } from '../common/BowDecoration';
import { LayoutDashboard, Image as ImageIcon, ExternalLink, LogOut } from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAdminAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 bg-[#FFF9F5] border-r border-[#F4C7D7] min-h-screen p-6 flex flex-col justify-between shrink-0">
      
      <div className="space-y-8">
        {/* Logo */}
        <Link to="/admin" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] flex items-center justify-center">
            <BowDecoration size={18} color="#542B38" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold tracking-widest text-[#542B38]">
              PETITE PHOTO
            </h2>
            <span className="text-[10px] font-sans text-[#B96F83] uppercase tracking-wider block -mt-1">
              Studio Admin
            </span>
          </div>
        </Link>

        {/* Nav Links */}
        <nav className="space-y-1.5">
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-medium transition-all ${
              isActive('/admin')
                ? 'bg-[#542B38] text-[#FFF9F5] shadow-sm font-semibold'
                : 'text-[#542B38] hover:bg-[#FBE8EF]'
            }`}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin/frames"
            className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-medium transition-all ${
              isActive('/admin/frames') || location.pathname.startsWith('/admin/frames/')
                ? 'bg-[#542B38] text-[#FFF9F5] shadow-sm font-semibold'
                : 'text-[#542B38] hover:bg-[#FBE8EF]'
            }`}
          >
            <ImageIcon size={16} />
            <span>Frames Management</span>
          </Link>
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="space-y-2 pt-6 border-t border-[#F4C7D7]/50">
        <Link
          to="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-medium text-[#542B38] hover:bg-[#FBE8EF] transition-colors"
        >
          <ExternalLink size={16} className="text-[#B96F83]" />
          <span>View Public Studio</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-medium text-[#B96F83] hover:bg-[#FBE8EF] hover:text-[#542B38] transition-colors text-left"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>

    </aside>
  );
};
