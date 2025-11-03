import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { promptsData, allPrompts } from '../data/prompts';
import PromptTile from '../components/PromptTile';
import PromptDisplay from '../components/PromptDisplay';
import { FileText, LifeBuoy, MessageSquare, Book, Mail, PlusCircle } from 'lucide-react';

const SectionIcon = ({ category }) => {
  switch (category) {
    case "Sales & Marketing": return <MessageSquare className="w-5 h-5 mr-2 text-gray-400" />;
    case "Product & Strategy": return <LifeBuoy className="w-5 h-5 mr-2 text-gray-400" />;
    case "Engineering & Support": return <Book className="w-5 h-5 mr-2 text-gray-400" />;
    case "Technical Help": return <FileText className="w-5 h-5 mr-2 text-gray-400" />;
    case "Contribute": return <PlusCircle className="w-5 h-5 mr-2 text-gray-400" />;
    default: return null;
  }
};

const allPromptsList = [ ...allPrompts, submissionPrompt ];
const findPromptById = (id) => allPromptsList.find(p => p.id === id);


export default function PromptsPage() {
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const navigate = useNavigate();
  const { promptId } = useParams();
  const promptDisplayRef = useRef(null);

  useEffect(() => {
    const prompt = promptId ? findPromptById(promptId) : null;
    setSelectedPrompt(prompt);
  }, [promptId]);

  useEffect(() => {
    if (!selectedPrompt) return;
    const handleClickOutside = (event) => {
      if (promptDisplayRef.current && !promptDisplayRef.current.contains(event.target)) {
        navigate('/');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectedPrompt, navigate]);


  const handleSelectPrompt = (prompt) => {
    navigate(promptId === prompt.id ? '/' : `/prompt/${prompt.id}`);
  };

  return (
    <div>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-white">Prompt Library Tutorial</h1>
        <p className="mt-2 text-lg text-gray-400">A prompt library example for you to learn how to add your own prompts to it.</p>
      </header>

      <div className="bg-[#1E2A47]/50 border border-gray-700 rounded-lg p-4 text-left mb-12">
        <p className="text-gray-300">
            <span className="font-semibold text-[#F38020]">How to use:</span> Select a prompt, add your inputs, copy the text, and paste it into Gemini. Prompts marked with 🎓 are great candidates for the deep research function.
        </p>
      </div>
      
      <div className="space-y-12">
        {/* Render prompts by category */}
        {Object.entries(promptsData).map(([category, prompts]) => (
            prompts.length > 0 && (
              <section key={category}>
                  <h2 className="text-2xl font-semibold mb-6 flex items-center border-b border-gray-800 pb-3"><SectionIcon category={category} />{category}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {prompts.map((prompt) => (
                          <PromptTile key={prompt.id} {...prompt} onClick={() => handleSelectPrompt(prompt)} isSelected={selectedPrompt?.id === prompt.id}/>
                      ))}
                  </div>
              </section>
            )
        ))}

         <section>
            <h2 className="text-2xl font-semibold mb-6 flex items-center border-b border-gray-800 pb-3"><SectionIcon category="Contribute" />Contribute</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                <PromptTile {...submissionPrompt} onClick={() => handleSelectPrompt(submissionPrompt)} isSelected={selectedPrompt?.id === submissionPrompt.id}/>
            </div>
        </section>
      </div>
    
      <div className={selectedPrompt ? "h-60" : "h-8"}></div>
    
      {selectedPrompt && (
          <div className="fixed bottom-0 left-0 right-0 z-30 px-4 pointer-events-none">
              <div ref={promptDisplayRef} className="max-w-4xl mx-auto pointer-events-auto">
                  <PromptDisplay selectedPrompt={selectedPrompt} />
              </div>
          </div>
      )}
    </div>
  );
}