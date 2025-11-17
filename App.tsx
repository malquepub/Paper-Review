import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload'; // Changed from PaperInput
import ReviewOptions from './components/ReviewOptions';
import ReviewOutput from './components/ReviewOutput';
import { getPaperReview } from './services/geminiService';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
    const [paperFile, setPaperFile] = useState<File | null>(null); // Changed from paperText
    const [selectedCriteria, setSelectedCriteria] = useState<string[]>([]);
    const [reviewResult, setReviewResult] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleCriteriaChange = (id: string) => {
        setSelectedCriteria(prev =>
            prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
        );
    };

    const handleReview = useCallback(async () => {
        if (!paperFile || selectedCriteria.length === 0) {
            setError("Please upload a paper and select at least one review criterion.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setReviewResult('');

        try {
            const result = await getPaperReview(paperFile, selectedCriteria);
            setReviewResult(result);
        } catch (e: unknown) {
            if (e instanceof Error) {
                setError(e.message);
            } else {
                setError("An unknown error occurred.");
            }
        } finally {
            setIsLoading(false);
        }
    }, [paperFile, selectedCriteria]);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full max-w-7xl mx-auto">
                    <div className="flex flex-col gap-8">
                        <div className="flex-grow min-h-[300px] lg:min-h-0">
                            <FileUpload
                                onFileChange={setPaperFile}
                                disabled={isLoading}
                            />
                        </div>
                        <div>
                            <ReviewOptions
                                selectedCriteria={selectedCriteria}
                                onCriteriaChange={handleCriteriaChange}
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    <div className="min-h-[500px] lg:min-h-0">
                         <ReviewOutput review={reviewResult} isLoading={isLoading} error={error} />
                    </div>
                </div>
            </main>
            <footer className="sticky bottom-0 bg-white/80 backdrop-blur-sm p-4 border-t border-slate-200">
                <div className="max-w-7xl mx-auto flex justify-center">
                    <button
                        onClick={handleReview}
                        disabled={isLoading || !paperFile || selectedCriteria.length === 0}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-sky-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none"
                    >
                        <SparklesIcon className="w-5 h-5" />
                        {isLoading ? 'Analyzing...' : 'Analyze Paper'}
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default App;