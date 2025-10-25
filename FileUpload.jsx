import { useRef, useState } from 'react';
import { FiUpload, FiMusic, FiAlertCircle } from 'react-icons/fi';
import { SUPPORTED_FORMATS } from '../constants/audio';

const FileUpload = ({ onFileSelect, onError }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const validateFile = (file) => {
    const maxSize = 500 * 1024 * 1024;
    
    if (file.size > maxSize) {
      return { valid: false, message: 'File is too large. Maximum size is 500MB.' };
    }

    const isValidType = SUPPORTED_FORMATS.includes(file.type) || 
                        file.name.match(/\.(mp3|wav|flac|m4a)$/i);
    
    if (!isValidType) {
      return { 
        valid: false, 
        message: 'Unsupported file format. Please upload MP3, WAV, FLAC, or M4A files.' 
      };
    }

    if (!file.type.startsWith('audio/') && !file.name.match(/\.(mp3|wav|flac|m4a)$/i)) {
      return { 
        valid: false, 
        message: 'File does not appear to be an audio file.' 
      };
    }

    return { valid: true };
  };

  const handleFile = (file) => {
    const validation = validateFile(file);
    
    if (!validation.valid) {
      if (onError) {
        onError(validation.message);
      } else {
        alert(validation.message);
      }
      return;
    }

    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (['flac', 'm4a'].includes(fileExtension)) {
      console.warn(`Loading ${fileExtension.toUpperCase()} file. Browser support may vary.`);
    }

    onFileSelect(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg p-8 md:p-12 text-center cursor-pointer transition-all duration-300 ${
        isDragging
          ? 'border-blue-500 bg-blue-500/10 scale-105'
          : 'border-dark-border hover:border-blue-500/50 hover:bg-dark-surface/50'
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".mp3,.wav,.flac,.m4a,audio/*"
        onChange={handleFileInput}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <FiMusic className="text-5xl md:text-6xl text-blue-500 animate-pulse" />
          <FiUpload className="text-2xl md:text-3xl text-blue-400 absolute -bottom-2 -right-2" />
        </div>
        
        <div>
          <h3 className="text-lg md:text-xl font-semibold mb-2">
            {isDragging ? 'Drop your audio file here' : 'Upload Audio File'}
          </h3>
          <p className="text-sm text-gray-400">
            Drag & drop or click to select
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Supports MP3, WAV, FLAC, M4A (up to 500MB)
          </p>
          <p className="text-xs text-gray-600 mt-1 flex items-center justify-center gap-1">
            <FiAlertCircle className="text-xs" />
            FLAC/M4A support may vary by browser
          </p>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
