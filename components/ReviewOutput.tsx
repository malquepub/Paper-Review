
import React from 'react';
import Loader from './Loader';
import { AlertTriangleIcon, SparklesIcon } from './icons';

interface ReviewOutputProps {
    review: string;
    isLoading: boolean;
    error: string | null;
}

const ReviewOutput: React.FC<ReviewOutputProps> = ({ review, isLoading, error }) => {
    const renderContent = () => {
        if (isLoading) {
            return <div className="flex items-center justify-center h-full"><Loader /></div>;
        }
        if (error) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-center text-red-600 bg-red-50 p-6 rounded-lg">
                    <AlertTriangleIcon className="w-12 h-12 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">An Error Occurred</h3>
                    <p className="text-red-500">{error}</p>
                </div>
            );
        }
        if (review) {
            return (
                <div className="prose prose-slate max-w-none p-1 whitespace-pre-wrap">
                    {review}
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
                <SparklesIcon className="w-16 h-16 mb-4 text-slate-400" />
                <h3 className="text-xl font-semibold">Your Review Awaits</h3>
                <p className="max-w-xs">Your AI-generated feedback will appear here once you submit your paper for analysis.</p>
            </div>
        );
    };

    return (
        <div className="bg-white p-4 sm:p-6 border border-slate-200 rounded-lg shadow-sm h-full overflow-y-auto">
            <h2 className="text-xl font-semibold text-slate-800 mb-4 sticky top-0 bg-white py-2 border-b">
                AI Feedback
            </h2>
            <div className="mt-4 h-[calc(100%-4rem)]">
                {renderContent()}
            </div>
        </div>
    );
};

export default ReviewOutput;
