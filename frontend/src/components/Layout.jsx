
import React from 'react';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
