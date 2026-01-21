import React from 'react';

interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  color?: string;
}

const Heading = ({ children, level = 1, className = '', color }: HeadingProps) => {
  const Tag = `h${level}` as React.ElementType;
  
  // Base styles: Inter font, weight 600, size 42px (md), 32px (mobile)
  const baseStyles = "font-semibold text-3xl md:text-[42px] leading-tight font-sans";
  const colorStyle = color ? `text-[${color}]` : 'text-gray-900';

  return (
    <Tag className={`${baseStyles} ${colorStyle} ${className}`}>
      {children}
    </Tag>
  );
};

export default Heading;
