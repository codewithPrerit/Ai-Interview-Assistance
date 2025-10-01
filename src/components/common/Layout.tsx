import React from 'react';
import { useAppSelector } from '../../store';
import { Navigation } from './Navigation';
import { IntervieweeTab } from '../interview/IntervieweeTab';
import { InterviewerTab } from '../dashboard/InterviewerTab';
import { WelcomeBackModal } from './WelcomeBackModal';

export const Layout: React.FC = () => {
  const { currentTab } = useAppSelector(state => state.ui);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {currentTab === 'interviewee' && <IntervieweeTab />}
        {currentTab === 'interviewer' && <InterviewerTab />}
      </main>

      <WelcomeBackModal />
    </div>
  );
};