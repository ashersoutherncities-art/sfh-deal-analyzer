'use client';

import { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  icon?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionCard({ title, icon, children, className = '' }: SectionCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`}>
      <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-3 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-800">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
