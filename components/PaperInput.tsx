
import React from 'react';

interface PaperInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    disabled: boolean;
}

const PaperInput: React.FC<PaperInputProps> = ({ value, onChange, disabled }) => {
    return (
        <div className="flex flex-col h-full">
            <label htmlFor="paper-text" className="text-lg font-semibold text-slate-700 mb-2">
                Paste Your Paper Text
            </label>
            <textarea
                id="paper-text"
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder="Enter the text of your academic paper here..."
                className="w-full flex-grow p-4 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 text-base leading-relaxed resize-none disabled:bg-slate-100 disabled:cursor-not-allowed"
            />
        </div>
    );
};

export default PaperInput;
