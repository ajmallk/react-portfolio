
import React from 'react';

interface SectionWrapperProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          {title}
        </h2>
        <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded"></div>
      </div>
      {children}
    </section>
  );
};

export default SectionWrapper;
