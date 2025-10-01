import React, { useState, useEffect, useRef } from 'react';
import { useInterview } from '../../hooks/useInterview';
import { useTimer } from '../../hooks/useTimer';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { Candidate, ChatMessage } from '../../types';

interface ChatInterfaceProps {
  candidate: Candidate;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ candidate }) => {
  const {
    currentSession,
    chatMessages,
    currentAnswer,
    startInterview,
    submitAnswer,
    updateAnswer,
    getCurrentQuestion,
    getProgress
  } = useInterview();

  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentQuestion = getCurrentQuestion();

  const { timeLeft, formatTime, statusColor, start: startTimer } = useTimer({
    duration: currentQuestion?.duration || 60,
    onExpire: () => {
      if (currentAnswer.trim()) {
        submitAnswer();
      }
    }
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    if (currentQuestion && !hasStarted) {
      startTimer();
      setHasStarted(true);
    }
  }, [currentQuestion, hasStarted, startTimer]);

  const handleStartInterview = () => {
    startInterview(candidate.id);
    setHasStarted(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentAnswer.trim()) {
      submitAnswer();
    }
  };

  const getTimerColor = () => {
    switch (statusColor) {
      case 'green': return 'text-green-600 border-green-500';
      case 'yellow': return 'text-yellow-600 border-yellow-500';
      case 'red': return 'text-red-600 border-red-500';
      default: return 'text-gray-600 border-gray-300';
    }
  };

  if (!currentSession) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Ready to Start Your Interview?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Interview Details:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Position: Full Stack Developer</li>
                <li>• Questions: 6 total (2 Easy, 2 Medium, 2 Hard)</li>
                <li>• AI-powered evaluation</li>
                <li>• Time limits per question</li>
              </ul>
            </div>

            <div className="text-center">
              <Button onClick={handleStartInterview} size="lg">
                Start Interview
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header with Progress */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-sm font-medium">
                Question {currentSession.currentQuestionIndex + 1} of {currentSession.questions.length}
              </div>
              <div className="w-32 h-2 bg-gray-200 rounded-full">
                <div 
                  className="h-full bg-blue-500 rounded-full transition-all duration-300"
                  style={{ width: `${getProgress()}%` }}
                />
              </div>
            </div>

            {currentQuestion && (
              <div className={`flex items-center space-x-2 px-3 py-1 border rounded-full ${getTimerColor()}`}>
                <span className="text-sm font-mono">{formatTime}</span>
                <span className="text-xs">{currentQuestion.difficulty}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white'
                      : message.type === 'ai'
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </CardContent>
      </Card>

      {/* Answer Input */}
      {currentSession.isActive && currentQuestion && (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Answer:
                </label>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => updateAnswer(e.target.value)}
                  className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Type your answer here..."
                  disabled={timeLeft === 0}
                />
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {currentAnswer.length} characters
                </div>

                <Button 
                  type="submit" 
                  disabled={!currentAnswer.trim() || timeLeft === 0}
                >
                  Submit Answer
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Interview Complete */}
      {!currentSession.isActive && currentSession.endTime && (
        <Card>
          <CardContent className="p-6 text-center">
            <div className="space-y-4">
              <div className="text-2xl">🎉</div>
              <h3 className="text-xl font-semibold">Interview Completed!</h3>
              <p className="text-gray-600">
                Thank you for completing the interview. Your responses have been recorded and will be reviewed shortly.
              </p>
              <Button onClick={() => window.location.reload()}>
                Start New Interview
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};