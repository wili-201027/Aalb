import { ReactNode } from "react";
import { Navigation } from "./Navigation";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {/* Main content with padding for fixed nav */}
      <main className="pt-0 md:pt-16 pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
}