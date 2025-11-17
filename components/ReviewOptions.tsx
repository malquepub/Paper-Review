
import React from 'react';
import { REVIEW_CRITERIA } from '../constants';
import type { ReviewCriterion } from '../types';

interface ReviewOptionsProps {
    selectedCriteria: string[];
    onCriteriaChange: (id: string) => void;
    disabled: boolean;
}

const ReviewOptionCard: React.FC<{
    criterion: ReviewCriterion;
    isSelected: boolean;
    onSelect: () => void;
    disabled: boolean;
}> = ({ criterion, isSelected, onSelect, disabled }) => {
    return (
        <div
            onClick={disabled ? undefined : onSelect}
            className={`
                p-4 border rounded-lg transition-all duration-200
                ${disabled ? 'bg-slate-100 cursor-not-allowed text-slate-400' : 'cursor-pointer hover:shadow-md hover:border-sky-500'}
                ${isSelected ? 'bg-sky-100 border-sky-500 ring-2 ring-sky-500' : 'bg-white border-slate-300'}
            `}
        >
            <div className="flex items-center">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={onSelect}
                    disabled={disabled}
                    className="h-4 w-4 rounded border-slate-400 text-sky-600 focus:ring-sky-500 cursor-pointer"
                    aria-labelledby={`label-${criterion.id}`}
                />
                <label id={`label-${criterion.id}`} className="ml-3 font-semibold text-slate-800">
                    {criterion.label}
                </label>
            </div>
            <p className="mt-1 text-sm text-slate-500 ml-7">{criterion.description}</p>
        </div>
    );
};

const ReviewOptions: React.FC<ReviewOptionsProps> = ({ selectedCriteria, onCriteriaChange, disabled }) => {
    return (
        <div>
            <h2 className="text-lg font-semibold text-slate-700 mb-3">
                Select Review Criteria
            </h2>
            <div className="space-y-3">
                {REVIEW_CRITERIA.map((criterion) => (
                    <ReviewOptionCard
                        key={criterion.id}
                        criterion={criterion}
                        isSelected={selectedCriteria.includes(criterion.id)}
                        onSelect={() => onCriteriaChange(criterion.id)}
                        disabled={disabled}
                    />
                ))}
            </div>
        </div>
    );
};

export default ReviewOptions;
