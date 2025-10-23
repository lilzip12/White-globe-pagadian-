
import React from 'react';
import type { Service } from './types';

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const WrenchScrewdriverIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5" />
    </svg>
);

const BoltIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A2.25 2.25 0 0011.25 11.25H4.5A2.25 2.25 0 002.25 13.5v7.5M2.25 13.5h9M18.75 6.75h1.5a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-1.5m-6-13.5h1.5a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-1.5m6-13.5v13.5" />
    </svg>
);

const PaintBrushIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.226c-3.42-.776-6.337-3.427-6.337-6.986C3.723 6.01 6.537 3.5 10.5 3.5c3.963 0 6.777 2.51 6.777 5.5s-2.814 5.5-6.777 5.5zM12 12a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
);

const HomeModernIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a.75.75 0 011.06 0l8.955 8.955a.75.75 0 01-1.061 1.06l-8.424-8.424-8.425 8.424a.75.75 0 01-1.06-1.06z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75v10.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V9.75" />
    </svg>
);


export const SERVICES: Service[] = [
  {
    icon: <SparklesIcon />,
    title: "Deep Cleaning",
    description: "Thorough top-to-bottom cleaning for homes and offices. We leave your space sparkling clean."
  },
  {
    icon: <WrenchScrewdriverIcon />,
    title: "Handyman Services",
    description: "General repairs, installations, and maintenance tasks. No job is too small for our skilled team."
  },
  {
    icon: <BoltIcon />,
    title: "Electrical Repairs",
    description: "Safe and reliable electrical services, from fixing outlets to wiring installations by certified pros."
  },
  {
    icon: <PaintBrushIcon />,
    title: "Painting Services",
    description: "Professional interior and exterior painting to give your property a fresh, new look."
  },
  {
    icon: <HomeModernIcon />,
    title: "Carpentry",
    description: "Custom furniture, repairs, and installations. Quality craftsmanship for your wooden fixtures."
  },
  {
    icon: <UsersIcon />,
    title: "Event Staffing",
    description: "Reliable and professional staff for your events, including setup, service, and clean-up crews."
  }
];
