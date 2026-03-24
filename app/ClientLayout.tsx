'use client';

import { useUser } from "@/contexts/UserContext";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Box, useTheme, alpha } from "@mui/material";
import GlobalHeader from "@/components/GlobalHeader";
import GlobalFooter from "@/components/GlobalFooter";
import Sidebar from "@/components/layout/Sidebar";
import LogInHeader from "@/components/layout/LogInHeader";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useTheme();
  const { user } = useUser();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Check if user is on dashboard routes
  const isDashboard = pathname?.startsWith('/dashboard');
  const isLoggedIn = !!user;
  
  // For dashboard pages with sidebar and login header (when logged in)
  if (isLoggedIn && isDashboard) {
    return (
      <>
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <LogInHeader />
            <main style={{ 
              flex: 1, 
              padding: '24px', 
              backgroundColor: alpha(theme.palette.background.default, 0.6),
              overflow: 'auto'
            }}>
              {children}
            </main>
          </div>
        </div>
        {/* <GlobalFooter /> */}
      </>
    );
  }
  
  // For non-dashboard pages or logged-out users
  return (
    <>
      <GlobalHeader />
      <main style={{ 
        minHeight: 'calc(100vh - 140px)',
        backgroundColor: theme.palette.background.default
      }}>
        {children}
      </main>
      <GlobalFooter />
    </>
  );
}