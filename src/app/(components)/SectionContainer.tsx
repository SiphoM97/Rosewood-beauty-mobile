import { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

const SectionContainer = ({ children, className }: SectionContainerProps) => {
  return (
    <section className={`py-16 px-4 md:px-8 lg:px-16 ${className}`}>
      {children}
    </section>
  );
};

export default SectionContainer;
