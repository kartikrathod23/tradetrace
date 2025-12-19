import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 max-w-7xl mx-auto py-8 px-4">
        <Outlet />
      </div>
    </div>
  );
}