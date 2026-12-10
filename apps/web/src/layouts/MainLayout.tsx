import type { ReactNode } from 'react';

interface MainLayoutProps {
  headerAction?: ReactNode;
  children: ReactNode;
}

export function MainLayout({ headerAction, children }: MainLayoutProps) {
  return (
    <div className="layout-shell">
      <header className="layout-header">
        <div className="layout-header-inner">
          <div>
            <h1 className="brand-title">MakeBatik AI</h1>
            <p className="brand-subtitle">
              Fondasi generator desain motif batik berbasis prompt
            </p>
          </div>
          {headerAction}
        </div>
      </header>
      <main className="layout-main">{children}</main>
    </div>
  );
}
