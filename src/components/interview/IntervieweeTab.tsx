import React, { useState } from 'react';
import { ResumeUpload } from './ResumeUpload';
import { ChatInterface } from './ChatInterface';
import { useInterview } from '../../hooks/useInterview';
import { Candidate } from '../../types';

export const IntervieweeTab: React.FC = () => {
  const [currentCandidate, setCurrentCandidate] = useState<Candidate | null>(null);
  const { currentSession } = useInterview();

  const handleCandidateReady = (candidate: Candidate) => {
    setCurrentCandidate(candidate);
  };

  if (!currentCandidate) {
    return <ResumeUpload onComplete={handleCandidateReady} />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <ChatInterface candidate={currentCandidate} />
    </div>
  );
};