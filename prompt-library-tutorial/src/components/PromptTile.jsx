import React from 'react';
import { GraduationCap } from 'lucide-react';

const PromptTile = ({ emoji, title, onClick, isSelected, isDeepResearchCandidate }) => {
    return(
      <button
        onClick={onClick}
        className={`
          relative flex flex-col items-center justify-center text-center p-4 rounded-lg 
          transition-all duration-200 ease-in-out
          w-full h-32
          ${isSelected 
            ? 'bg-[#F38020] text-white scale-105 shadow-orange' 
            : 'bg-[#1E2A47] hover:bg-[#2a395a] transform hover:-translate-y-1'
          }
        `}
      >
        {isDeepResearchCandidate && (
            <div className="absolute top-2 right-2" title="Good for Gemini Deep Research">
                <GraduationCap className="w-5 h-5 text-blue-400" />
            </div>
        )}
        <span className="text-4xl mb-2 mt-2">{emoji}</span>
        <span className="font-medium text-sm">{title}</span>
      </button>
    );
};

// This is the crucial line that makes it a default export
export default PromptTile;