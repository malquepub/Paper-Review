
import React from 'react';
import { BookOpenIcon } from './icons';

const Header: React.FC = () => {
    return (
        <header className="text-center p-4 sm:p-6 border-b border-slate-200">
            <div className="flex items-center justify-center gap-3">
                <BookOpenIcon className="w-8 h-8 text-sky-600" />
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
                    Academic Paper Review
                </h1>
            </div>
            <p className="mt-2 text-md text-slate-500 max-w-2xl mx-auto">
                Get instant, AI-powered feedback to elevate your writing. Paste your text, select your focus areas, and receive a comprehensive review.
            </p>
        </header>
    );
};

export default Header;
