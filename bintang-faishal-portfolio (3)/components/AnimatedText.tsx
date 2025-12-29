
import React from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "", delay = 0.2 }) => {
  const words = text.split(" ");
  
  return (
    <div className={`overflow-visible ${className}`}>
      {words.map((word, i) => (
        <span 
          key={i} 
          className="word-animation inline-block mr-[0.25em]"
          style={{ 
            animationDelay: `${delay + i * 0.1}s`,
            fontFamily: 'Comfortaa, sans-serif'
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
};

export default AnimatedText;
