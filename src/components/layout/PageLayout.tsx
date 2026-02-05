import { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background-base">
      <Navigation />
      <main className="flex-1 container">
        {children}
      </main>
      <Footer />
    </div>
  );
}
