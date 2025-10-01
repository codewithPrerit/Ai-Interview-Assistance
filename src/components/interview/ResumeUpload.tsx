import React, { useState } from 'react';
import { useFileUpload } from '../../hooks/useFileUpload';
import { useAppDispatch } from '../../store';
import { addCandidate } from '../../store/slices/candidatesSlice';
import { resumeParserService } from '../../services/resumeParser';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { Candidate } from '../../types';

interface ExtractedInfo {
  name: string;
  email: string;
  phone: string;
  experience: string;
  skills: string;
}

export const ResumeUpload: React.FC<{ onComplete: (candidate: Candidate) => void }> = ({ onComplete }) => {
  const dispatch = useAppDispatch();
  const [extractedInfo, setExtractedInfo] = useState<ExtractedInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { getRootProps, getInputProps, isDragActive, uploading, uploadError } = useFileUpload({
    onUploadComplete: async (result) => {
      if (result.success && result.text) {
        setIsProcessing(true);

        // Extract candidate information from resume text
        const info = resumeParserService.extractCandidateInfo(result.text);

        setExtractedInfo({
          name: info.name || '',
          email: info.email || '',
          phone: info.phone || '',
          experience: info.experience || '',
          skills: info.skills || '',
        });

        setIsProcessing(false);
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!extractedInfo) return;

    const candidate: Candidate = {
      id: `candidate_${Date.now()}`,
      name: extractedInfo.name,
      email: extractedInfo.email,
      phone: extractedInfo.phone,
      experience: extractedInfo.experience,
      skills: extractedInfo.skills,
      position: 'Full Stack Developer',
      status: 'Not Started',
      date: new Date().toISOString().split('T')[0],
      answers: [],
    };

    dispatch(addCandidate(candidate));
    onComplete(candidate);
  };

  const handleInfoChange = (field: keyof ExtractedInfo, value: string) => {
    if (extractedInfo) {
      setExtractedInfo({ ...extractedInfo, [field]: value });
    }
  };

  if (extractedInfo) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Confirm Your Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={extractedInfo.name}
                  onChange={(e) => handleInfoChange('name', e.target.value)}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={extractedInfo.email}
                  onChange={(e) => handleInfoChange('email', e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={extractedInfo.phone}
                  onChange={(e) => handleInfoChange('phone', e.target.value)}
                  required
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience</Label>
                <Input
                  id="experience"
                  value={extractedInfo.experience}
                  onChange={(e) => handleInfoChange('experience', e.target.value)}
                  placeholder="e.g., 3 years"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Technical Skills</Label>
              <Input
                id="skills"
                value={extractedInfo.skills}
                onChange={(e) => handleInfoChange('skills', e.target.value)}
                placeholder="e.g., React, Node.js, Python"
              />
            </div>

            <div className="flex space-x-4">
              <Button type="submit" className="flex-1">
                Start Interview
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setExtractedInfo(null)}
              >
                Upload Different Resume
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Your Resume</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragActive 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-blue-400'
            }
            ${uploading ? 'pointer-events-none opacity-50' : ''}
          `}
        >
          <input {...getInputProps()} />

          {uploading || isProcessing ? (
            <div className="flex flex-col items-center space-y-2">
              <LoadingSpinner />
              <p className="text-gray-600">
                {uploading ? 'Uploading...' : 'Processing resume...'}
              </p>
            </div>
          ) : (
            <>
              <div className="text-4xl mb-4">📄</div>
              <p className="text-lg mb-2">
                {isDragActive
                  ? 'Drop your resume here...'
                  : 'Drag & drop your resume here, or click to browse'
                }
              </p>
              <p className="text-sm text-gray-500">
                Supported formats: PDF, DOCX (Max 5MB)
              </p>
            </>
          )}
        </div>

        {uploadError && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">❌ {uploadError}</p>
          </div>
        )}

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800 text-sm">
            <strong>📋 What happens next:</strong>
            <br />
            1. Upload your resume (PDF/DOCX)
            <br />
            2. We'll extract your basic information
            <br />
            3. Confirm/complete any missing details
            <br />
            4. Start your AI-powered interview!
          </p>
        </div>
      </CardContent>
    </Card>
  );
};