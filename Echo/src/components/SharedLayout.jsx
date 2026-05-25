import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const SharedLayout = ({ children, role }) => {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header role={role} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
