import { Outlet } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Navbar, Footer } from '@/shared/components/Navbar';
import { CommandPalette, useCommandPalette } from '@/shared/components/CommandPalette';
import { ToastContainer } from '@/shared/components/Toast';

interface MainLayoutProps {
  children?: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { open, openPalette, closePalette } = useCommandPalette();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenSearch={openPalette} />
      <main id="main-content" className="flex-1">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <CommandPalette open={open} onClose={closePalette} />
      <ToastContainer />
    </div>
  );
}
