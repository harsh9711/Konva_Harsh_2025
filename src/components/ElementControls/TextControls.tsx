import React, { useState } from 'react';
import { Type } from 'lucide-react';

interface TextControlsProps {
    onAddText: (text: string) => void;
}

export const TextControls: React.FC<TextControlsProps> = ({ onAddText }) => {
    const [textInput, setTextInput] = useState('');

    const handleAddText = () => {
        if (!textInput.trim()) return;
        onAddText(textInput);
        setTextInput('');
    };

    return (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-gray-600" />
                <h3 className="font-medium text-gray-900">Text</h3>
            </div>
            <div className="flex gap-2">
                <input
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddText()}
                />
                <button
                    className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-lg transition-colors duration-200 font-medium disabled:opacity-50"
                    onClick={handleAddText}
                    disabled={!textInput.trim()}
                >
                    Add
                </button>
            </div>
        </div>
    );
};