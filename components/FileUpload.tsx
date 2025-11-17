import React, { useState, useCallback } from 'react';
import { UploadIcon, FileTextIcon, TrashIcon } from './icons';

interface FileUploadProps {
    onFileChange: (file: File | null) => void;
    disabled: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, disabled }) => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (selectedFile: File | null) => {
        if (selectedFile) {
            // Optional: Validate file type here if needed
            setFile(selectedFile);
            onFileChange(selectedFile);
        }
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (disabled) return;

        const droppedFiles = e.dataTransfer.files;
        if (droppedFiles && droppedFiles.length > 0) {
            handleFileChange(droppedFiles[0]);
        }
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFileChange(files[0]);
        }
    };

    const removeFile = () => {
        setFile(null);
        onFileChange(null);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="flex flex-col h-full">
            <label className="text-lg font-semibold text-slate-700 mb-2">
                Upload Your Paper
            </label>
            {!file ? (
                <div
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className={`
                        flex-grow flex items-center justify-center border-2 border-dashed rounded-lg transition-colors duration-200
                        ${disabled ? 'bg-slate-100 cursor-not-allowed border-slate-300' : 'border-slate-400 hover:border-sky-500'}
                        ${isDragging ? 'border-sky-500 bg-sky-50' : ''}
                    `}
                >
                    <label htmlFor="file-upload" className={`flex flex-col items-center justify-center p-8 text-center ${disabled ? 'text-slate-400' : 'cursor-pointer text-slate-500'}`}>
                        <UploadIcon className="w-12 h-12 mb-4" />
                        <span className="font-semibold">Click to upload or drag and drop</span>
                        <span className="text-sm">PDF, DOC, or DOCX</span>
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileInputChange}
                        disabled={disabled}
                    />
                </div>
            ) : (
                <div className="flex-grow flex items-center justify-center border-2 border-solid border-green-500 bg-green-50 rounded-lg p-6">
                    <div className="flex items-center space-x-4">
                        <FileTextIcon className="w-12 h-12 text-green-600" />
                        <div className="text-left">
                            <p className="font-semibold text-slate-800 truncate" title={file.name}>{file.name}</p>
                            <p className="text-sm text-slate-500">{formatFileSize(file.size)}</p>
                        </div>
                        <button onClick={removeFile} disabled={disabled} className="p-2 text-slate-500 hover:text-red-600 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50">
                            <TrashIcon className="w-6 h-6" />
                            <span className="sr-only">Remove file</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileUpload;