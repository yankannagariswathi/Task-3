import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import { useTheme } from '../context/ThemeContext';

const ResumeUpload = ({ onFileSelect, selectedFile }) => {
  const { isDark } = useTheme();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [uploadMode, setUploadMode] = useState('file');
  const [sessionId] = useState(uuidv4());
  const canvasRef = useRef(null);

  const onDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        onFileSelect(file);
        setUploadProgress(0);
        const interval = setInterval(() => {
          setUploadProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval);
              return 100;
            }
            return prev + 10;
          });
        }, 100);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  useEffect(() => {
    if (uploadMode === 'qr' && canvasRef.current) {
      const url = `${window.location.origin}/mobile-upload/${sessionId}`;
      QRCode.toCanvas(canvasRef.current, url, {
        width: 200,
        margin: 2,
        color: {
          dark: isDark ? '#FFFFFF' : '#000000',
          light: isDark ? '#374151' : '#FFFFFF',
        },
      });
    }
  }, [uploadMode, sessionId, isDark]);

  return (
    <div
      className={`${
        isDark ? 'bg-gray-800 shadow-blue-900/40' : 'bg-white shadow-2xl'
      } rounded-2xl p-8 transition-all duration-300`}
    >
      <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
        Upload Resume
      </h3>

      <div className="flex items-center justify-center mb-6">
        <span
          className={`mr-3 text-sm font-medium ${
            uploadMode === 'file' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-500'
          }`}
        >
          File Upload
        </span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={uploadMode === 'qr'}
            onChange={() => setUploadMode(uploadMode === 'file' ? 'qr' : 'file')}
          />
          <div
            className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 ${
              isDark ? 'bg-gray-600 after:border-gray-400' : 'bg-gray-200 after:border-gray-300'
            } peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300`}
          ></div>
        </label>
        <span
          className={`ml-3 text-sm font-medium ${
            uploadMode === 'qr' ? 'text-blue-600' : isDark ? 'text-gray-300' : 'text-gray-500'
          }`}
        >
          QR Code
        </span>
      </div>

      {uploadMode === 'file' ? (
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
            isDragActive && !isDragReject ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''
          } ${
            isDragReject
              ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
              : isDark
              ? 'border-gray-600 hover:border-gray-500'
              : 'border-gray-300 hover:border-gray-400'
          } ${selectedFile ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''}`}
        >
          <input {...getInputProps()} />

          <div className="space-y-4">
            {!selectedFile ? (
              <>
                <div className={`mx-auto w-12 h-12 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 48 48">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    />
                  </svg>
                </div>
                <div>
                  <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume here'}
                  </p>
                  <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    or click to select a file
                  </p>
                  <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    Supports PDF, DOC, DOCX (max 10MB)
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 mx-auto text-green-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 48 48">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <div>
                  <p className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {selectedFile.name}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  {uploadProgress < 100 && (
                    <div className="mt-3">
                      <div className={`rounded-full h-2 ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Uploading... {uploadProgress}%
                      </p>
                    </div>
                  )}
                  {uploadProgress === 100 && (
                    <p className="text-sm text-green-600 mt-2">✓ Ready for analysis</p>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileSelect(null);
                    setUploadProgress(0);
                  }}
                  className="text-sm text-red-600 hover:text-red-700 underline"
                >
                  Remove file
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-2xl p-8 text-center ${
            isDark ? 'border-gray-600 bg-gray-700/30' : 'border-gray-300 bg-white'
          }`}
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className={`p-4 rounded-lg bg-white`}>
                <canvas ref={canvasRef} />
              </div>
            </div>
            <div>
              <p className={`text-lg font-medium ${isDark ? 'text-gray-200' : 'text-gray-600'}`}>
                Scan to Upload Resume
              </p>
              <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Scan this QR code with any device to upload your resume
              </p>
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                Session ID: {sessionId.slice(0, 8)}...
              </p>
            </div>
          </div>
        </div>
      )}

      {isDragReject && uploadMode === 'file' && (
        <p className="mt-2 text-sm text-red-600">Please upload a valid resume file (PDF, DOC, DOCX)</p>
      )}
    </div>
  );
};

export default ResumeUpload;
