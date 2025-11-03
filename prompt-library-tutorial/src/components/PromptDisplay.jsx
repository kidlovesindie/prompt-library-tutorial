import React, { useState, useEffect } from 'react';
import { Copy, ChevronDown, ChevronUp, Loader2, GraduationCap, Wand2, Check } from 'lucide-react';
import PromptInputModal from './PromptInputModal';

const PromptDisplay = ({ selectedPrompt }) => {
  const [copyText, setCopyText] = useState('Copy');
  const [isExpanded, setIsExpanded] = useState(false);
  const [rawPromptContent, setRawPromptContent] = useState('');
  const [filledPromptContent, setFilledPromptContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputsAreFilled, setInputsAreFilled] = useState(false);

  useEffect(() => {
    setCopyText('Copy');
    setIsExpanded(false);
    setInputsAreFilled(false);
    
    const promptContent = selectedPrompt?.promptText || selectedPrompt?.prompt || '';

    setRawPromptContent(promptContent);
    setFilledPromptContent(promptContent);
    setIsLoading(false);

  }, [selectedPrompt]);

  const handleOpenInputModal = () => {
    setIsModalOpen(true);
  };

  const handleFormSubmitAndCopy = (formData) => {
    return new Promise((resolve, reject) => {
      let newContent = rawPromptContent;
      for (const [key, value] of Object.entries(formData)) {
        newContent = newContent.replace(new RegExp(`{{${key}}}`, 'g'), value || `{{${key}}}`);
      }
      setFilledPromptContent(newContent);
      setInputsAreFilled(true);

      navigator.clipboard.writeText(newContent).then(() => {
        trackPromptUsage();
        resolve();
      }).catch(err => {
        console.error('Failed to copy text: ', err);
        reject(err);
      });
    });
  };

  const handleCopy = () => {
    if (!filledPromptContent || isLoading) return;
    navigator.clipboard.writeText(filledPromptContent).then(() => {
        setCopyText('Copied!');
        trackPromptUsage();
        setTimeout(() => setCopyText('Copy'), 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        setCopyText('Failed!');
        setTimeout(() => setCopyText('Copy'), 2000);
    });
  };

  const trackPromptUsage = async () => {
    if (!selectedPrompt.id) return;
    
    try {
        await fetch('/api/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                promptId: selectedPrompt.id, 
                promptVersion: selectedPrompt.version,
                promptTitle: selectedPrompt.title 
            }),
        });
    } catch (error) {
        console.error('Could not track prompt usage:', error);
    }
  };

  const hasInputs = selectedPrompt?.inputs && selectedPrompt.inputs.length > 0;

  const promptLines = (filledPromptContent || '').split('\n');
  const isLongPrompt = promptLines.length > 3;
  const displayText = isLongPrompt && !isExpanded 
    ? promptLines.slice(0, 3).join('\n') + '\n...'
    : filledPromptContent;

  return (
    <>
      {hasInputs && (
        <PromptInputModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          prompt={selectedPrompt}
          onSubmit={handleFormSubmitAndCopy}
        />
      )}

      <div className="sticky bottom-0 bg-[#0A101C]/80 backdrop-blur-md p-4 mt-8 rounded-t-xl border-t border-x border-gray-700/50 shadow-2xl max-h-[80vh] overflow-y-auto">
        <div className="p-6 bg-[#0D1117] rounded-lg relative border border-gray-700">
          <div className='flex w-full justify-between items-start'>

            <div className="flex items-start flex-col flex-1 pr-4">
              <div className='flex items-center gap-2'>
                <h3 className="text-lg font-semibold text-white">{selectedPrompt.title}</h3>
                {selectedPrompt.isDeepResearchCandidate && <div title="Good for Gemini Deep Research"><GraduationCap className="w-5 h-5 text-blue-400" /></div>}
              </div>
              {selectedPrompt.description && <p className="text-sm text-gray-400 mt-1 mb-4">{selectedPrompt.description}</p>}
            </div>

            <div className="flex items-start gap-2">
              {hasInputs ? (
                <button 
                  onClick={handleOpenInputModal}
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-white ${
                    inputsAreFilled 
                      ? 'bg-green-600 hover:bg-green-500' 
                      : 'bg-purple-600 hover:bg-purple-500'
                  }`}
                >
                  {inputsAreFilled ? <Check className="w-4 h-4 mr-2" /> : <Wand2 className="w-4 h-4 mr-2" />}
                  {inputsAreFilled ? 'Inputs Added' : 'Add Your Inputs'}
                </button>
              ) : (
                <button 
                  onClick={handleCopy} 
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${copyText === 'Copied!' ? 'bg-green-600' : 'bg-[#F38020] hover:bg-orange-500'} text-white`} 
                  disabled={isLoading}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {copyText}
                </button>
              )}
            </div>
          </div>
          
          <div className="relative mt-4">
              <div className="font-mono text-sm text-gray-300 whitespace-pre-wrap pr-4 bg-[#0A101C] p-4 rounded-md border border-gray-800 min-h-[90px]">
                {isLoading ? <div className="flex items-center justify-center h-full"><Loader2 className="animate-spin w-6 h-6 text-gray-400" /></div> : <p>{displayText}</p>}
              </div>
              {isLongPrompt && !isLoading && <button onClick={() => setIsExpanded(!isExpanded)} className="absolute -bottom-3 right-4 flex items-center text-xs text-gray-400 hover:text-white bg-[#1E2A47] px-2 py-1 rounded-full border border-gray-600">{isExpanded ? <ChevronUp size={14}/> : <ChevronDown size={14} />}<span className="ml-1">{isExpanded ? 'Show Less' : 'Show More'}</span></button>}
          </div>
        </div>
      </div>
    </>
  );
};

export default PromptDisplay;