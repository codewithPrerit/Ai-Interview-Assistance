import React from 'react';
import { useAppSelector, useAppDispatch } from '../../store';
import { setShowWelcomeBack } from '../../store/slices/uiSlice';
import { resumeInterview } from '../../store/slices/interviewSlice';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';

export const WelcomeBackModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { showWelcomeBack } = useAppSelector(state => state.ui);
  const { currentSession } = useAppSelector(state => state.interview);

  const handleResume = () => {
    dispatch(resumeInterview());
    dispatch(setShowWelcomeBack(false));
  };

  const handleStartNew = () => {
    // Clear current session and start new
    dispatch(setShowWelcomeBack(false));
    // Additional logic to clear session would go here
  };

  if (!showWelcomeBack || !currentSession) return null;

  return (
    <Dialog open={showWelcomeBack} onOpenChange={() => dispatch(setShowWelcomeBack(false))}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <span>👋</span>
            <span>Welcome Back!</span>
          </DialogTitle>
          <DialogDescription>
            We found an incomplete interview session. Would you like to continue where you left off?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Session Details:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Progress: {currentSession.currentQuestionIndex + 1} of {currentSession.questions.length} questions</li>
              <li>• Status: {currentSession.isPaused ? 'Paused' : 'Active'}</li>
              <li>• Started: {currentSession.startTime ? new Date(currentSession.startTime).toLocaleTimeString() : 'N/A'}</li>
            </ul>
          </div>

          <div className="flex space-x-3">
            <Button onClick={handleResume} className="flex-1">
              Continue Interview
            </Button>
            <Button 
              onClick={handleStartNew} 
              variant="outline" 
              className="flex-1"
            >
              Start New
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};