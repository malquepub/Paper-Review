
import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
            <p className="text-slate-500 text-lg font-medium">Analyzing your paper...</p>
        </div>
    );
};

export default Loader;
