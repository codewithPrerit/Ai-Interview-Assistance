import React from 'react';
import { CandidatesList } from './CandidatesList';
import { Statistics } from './Statistics';

export const InterviewerTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <Statistics />
      <CandidatesList />
    </div>
  );
};