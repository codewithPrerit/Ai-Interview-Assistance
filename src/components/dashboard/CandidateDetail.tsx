import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Candidate } from '../../types';

interface CandidateDetailProps {
  candidate: Candidate;
  onClose: () => void;
}

export const CandidateDetail: React.FC<CandidateDetailProps> = ({ candidate, onClose }) => {
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDifficultyBadge = (difficulty: string) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded";
    switch (difficulty) {
      case 'Easy':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'Medium':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'Hard':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const averageScore = candidate.answers.length > 0 
    ? candidate.answers.reduce((sum, answer) => sum + answer.score, 0) / candidate.answers.length
    : 0;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <span>👤</span>
            <span>{candidate.name}</span>
          </DialogTitle>
          <DialogDescription>
            Detailed interview results and candidate information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Candidate Info */}
          <Card>
            <CardHeader>
              <CardTitle>Candidate Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Name</label>
                  <p className="font-medium">{candidate.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="font-medium">{candidate.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="font-medium">{candidate.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Experience</label>
                  <p className="font-medium">{candidate.experience || 'N/A'}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-500">Skills</label>
                  <p className="font-medium">{candidate.skills || 'N/A'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interview Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Interview Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{candidate.answers.length}</div>
                  <div className="text-sm text-gray-500">Questions Answered</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${getScoreColor(averageScore)}`}>
                    {averageScore.toFixed(1)}/10
                  </div>
                  <div className="text-sm text-gray-500">Average Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {candidate.answers.reduce((sum, a) => sum + a.timeUsed, 0)}s
                  </div>
                  <div className="text-sm text-gray-500">Total Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{candidate.status}</div>
                  <div className="text-sm text-gray-500">Status</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Questions & Answers */}
          {candidate.answers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Interview Responses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidate.answers.map((answer, index) => (
                    <div key={answer.questionId} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-gray-500">
                              Question {index + 1}
                            </span>
                            <span className={getDifficultyBadge(answer.difficulty)}>
                              {answer.difficulty}
                            </span>
                          </div>
                          <p className="font-medium text-gray-900 mb-2">{answer.question}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${getScoreColor(answer.score)}`}>
                            {answer.score}/10
                          </div>
                          <div className="text-xs text-gray-500">{answer.timeUsed}s</div>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded p-3 mb-3">
                        <label className="text-sm font-medium text-gray-700">Answer:</label>
                        <p className="text-gray-800 mt-1">{answer.answer}</p>
                      </div>

                      {answer.aiEvaluation && (
                        <div className="bg-blue-50 rounded p-3">
                          <label className="text-sm font-medium text-blue-700">AI Evaluation:</label>
                          <p className="text-blue-800 mt-1 text-sm">{answer.aiEvaluation}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-end space-x-2 mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};