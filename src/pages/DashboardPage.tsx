import DashboardMock from '@/components/ui/DashboardMock';
import { FiSettings, FiLogOut } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex">
      {/* This is a full-screen version of the dashboard mock */}
      <div className="w-full h-screen flex flex-col">
        <header className="bg-white border-b border-border px-8 py-4 flex justify-between items-center">
          <h1 className="font-display text-2xl">Nexora Command Center</h1>
          <div className="flex items-center gap-4">
            <Link to="/settings" className="p-2 hover:bg-muted rounded-full transition-colors">
              <FiSettings className="w-5 h-5" />
            </Link>
            <Link to="/login" className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors">
              <FiLogOut className="w-5 h-5" />
            </Link>
          </div>
        </header>
        
        <div className="flex-1 overflow-hidden">
          <DashboardMock />
        </div>
      </div>
    </div>
  );
}