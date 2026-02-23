'use client';

import { ReactNode, useState, useEffect } from 'react';
import TopBar from '@/components/top-bar/TopBar';
import LeftBar from '@/components/left-bar/LeftBar';
import '../../app/globals.css';
import { useRouter } from 'next/navigation';
import { EnvContext } from '@/context/EnvContext';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      console.log("Please login")
      router.push('/auth/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  if (isCheckingAuth) return null;

  return (
    <EnvContext.Provider value={{ isLive, setIsLive }}>
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`bg-[#002d19] w-[272px] h-full flex-shrink-0 z-20 transform transition-transform duration-300 ease-in-out
          fixed md:relative
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0`}
      >
        <LeftBar />
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Main content wrapper */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* TopBar */}
        {/* <div className="h-[65px] w-full bg-white shadow z-30">
          <TopBar toggleSidebar={toggleSidebar} />
        </div> */}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-5 bg-white">
          {children}
        </main>
      </div>
    </div>
    </EnvContext.Provider>
  );
}
