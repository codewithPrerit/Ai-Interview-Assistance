import { useState, useCallback } from 'react';
import { useDropzone, DropzoneOptions } from 'react-dropzone';
import { resumeParserService } from '../services/resumeParser';
import { FileUploadResult } from '../types';

interface UseFileUploadProps {
  onUploadComplete?: (result: FileUploadResult & { file: File }) => void;
  maxSize?: number;
  acceptedTypes?: string[];
}

export const useFileUpload = ({
  onUploadComplete,
  maxSize = 5 * 1024 * 1024, // 5MB
  acceptedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
}: UseFileUploadProps = {}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setUploading(true);
    setUploadError(null);

    try {
      const result = await resumeParserService.parseResumeFile(file);

      if (result.success) {
        setUploadedFile(file);
        onUploadComplete?.({ ...result, file });
      } else {
        setUploadError(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('Failed to process file');
    } finally {
      setUploading(false);
    }
  }, [onUploadComplete]);

  const dropzoneOptions: DropzoneOptions = {
    onDrop,
    accept: acceptedTypes.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
    maxSize,
    multiple: false,
    disabled: uploading,
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone(dropzoneOptions);

  const resetUpload = () => {
    setUploadedFile(null);
    setUploadError(null);
    setUploading(false);
  };

  return {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    uploading,
    uploadError,
    uploadedFile,
    resetUpload,
  };
};