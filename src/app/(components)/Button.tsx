import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'outline';
}

const Button = ({ children, onClick, className, variant = 'primary' }: ButtonProps) => {
  const baseClasses = "font-body py-3 px-8 rounded-full transition-colors duration-300";
  
  const styles = {
    primary: "bg-main text-white hover:bg-secondary",
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
