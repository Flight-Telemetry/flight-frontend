import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-black p-6">
      <main className="max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}

