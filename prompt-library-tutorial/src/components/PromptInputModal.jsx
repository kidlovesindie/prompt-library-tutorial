import React, { useState, useEffect } from 'react';
import { Copy, Check, X, Loader2 } from 'lucide-react';

const PromptInputModal = ({ isOpen, onClose, prompt, onSubmit }) => {
  const [formState, setFormState] = useState({});
  const [buttonState, setButtonState] = useState('default'); // 'default', 'loading', 'success', 'error'

  useEffect(() => {
    if (prompt?.inputs) {
      const initialState = prompt.inputs.reduce((acc, input) => {
        acc[input.id] = '';
        return acc;
      }, {});
      setFormState(initialState);
    }
  }, [prompt]);
  
  // Reset button when modal is opened
  useEffect(() => {
    if (isOpen) {
        setButtonState('default');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonState('loading');
    onSubmit(formState)
      .then(() => {
        setButtonState('success');
        setTimeout(() => {
          onClose();
        }, 1500);
      })
      .catch(() => {
        setButtonState('error');
        setTimeout(() => {
          setButtonState('default');
        }, 2000);
      });
  };
  
  const handleOverlayClick = (e) => {
    if (e.target.id === 'modal-overlay') {
      onClose();
    }
  };

  const getButtonContent = () => {
    switch (buttonState) {
      case 'success':
        return <><Check className="w-5 h-5 mr-2" /> Copied!</>;
      case 'error':
        return <><X className="w-5 h-5 mr-2" /> Failed!</>;
      case 'loading':
        return <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Copying...</>;
      default:
        return <><Copy className="w-5 h-5 mr-2" /> Copy</>;
    }
  };
  
  const getButtonClass = () => {
    switch (buttonState) {
        case 'success': return 'bg-green-600';
        case 'error': return 'bg-red-600';
        default: return 'bg-[#F38020] hover:bg-orange-500';
    }
  }

  return (
    <div 
      id="modal-overlay"
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center transition-opacity duration-300"
    >
      <div className="bg-[#0D1117] rounded-xl border border-gray-700 shadow-2xl p-6 sm:p-8 w-full max-w-2xl transform transition-all duration-300">
        <div className="flex justify-between items-start mb-2">
            <h2 className="text-2xl font-bold text-white">Customize Prompt: <span className="text-[#F38020]">{prompt.title}</span></h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
        </div>
        <p className="text-gray-400 mb-2">Fill in the details below to tailor the prompt. Once submitted, it will be copied to your clipboard to paste into Gemini.</p>
        <p className="text-sm text-gray-400 italic mb-6">These inputs are optional but strongly recommended for the best results.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
            {prompt.inputs.map(input => (
              <div key={input.id}>
                <label htmlFor={input.id} className="block text-sm font-medium text-gray-300 mb-2">
                  {input.label}
                </label>
                {input.type === 'textarea' ? (
                  <textarea
                    id={input.id}
                    name={input.id}
                    value={formState[input.id] || ''}
                    onChange={handleInputChange}
                    placeholder={input.placeholder || ''}
                    rows="4"
                    className="w-full bg-[#0A101C] border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-[#F38020] focus:outline-none"
                  />
                ) : (
                  <input
                    type={input.type || 'text'}
                    id={input.id}
                    name={input.id}
                    value={formState[input.id] || ''}
                    onChange={handleInputChange}
                    placeholder={input.placeholder || ''}
                    className="w-full bg-[#0A101C] border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-[#F38020] focus:outline-none"
                  />
                )}
                {input.description && <p className="text-xs text-gray-500 mt-2">{input.description}</p>}
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <button 
              type="submit" 
              className={`flex items-center justify-center px-8 py-2.5 text-white font-semibold rounded-md transition-colors min-w-[140px] ${getButtonClass()}`}
              disabled={buttonState === 'loading' || buttonState === 'success'}
            >
              {getButtonContent()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PromptInputModal;