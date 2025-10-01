import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../store';
import { selectCandidate, setSearchTerm, setSortBy, setFilter } from '../../store/slices/candidatesSlice';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { CandidateDetail } from './CandidateDetail';
import { Candidate } from '../../types';

export const CandidatesList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { candidates, selectedCandidate, searchTerm, sortBy, filter } = useAppSelector(state => state.candidates);
  const [showDetail, setShowDetail] = useState(false);

  // Filter and sort candidates
  const filteredCandidates = candidates
    .filter(candidate => {
      const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           candidate.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter = filter === 'all' || 
        (filter === 'completed' && candidate.status === 'Completed') ||
        (filter === 'in-progress' && candidate.status === 'In Progress') ||
        (filter === 'not-started' && candidate.status === 'Not Started');

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'score':
          return (b.score || 0) - (a.score || 0);
        case 'date':
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

  const handleCandidateSelect = (candidate: Candidate) => {
    dispatch(selectCandidate(candidate.id));
    setShowDetail(true);
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    switch (status) {
      case 'Completed':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'In Progress':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'Not Started':
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'text-gray-500';
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Candidates ({filteredCandidates.length})</CardTitle>

            <div className="flex items-center space-x-2">
              {/* Search */}
              <Input
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                className="w-64"
              />

              {/* Filter */}
              <select
                value={filter}
                onChange={(e) => dispatch(setFilter(e.target.value as any))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value as any))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="score">Sort by Score</option>
              </select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {filteredCandidates.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📋</div>
              <p>No candidates found</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleCandidateSelect(candidate)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">
                        {candidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900">{candidate.name}</h3>
                      <p className="text-sm text-gray-500">{candidate.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Experience</div>
                      <div className="font-medium">{candidate.experience || 'N/A'}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-500">Score</div>
                      <div className={`font-medium ${getScoreColor(candidate.score)}`}>
                        {candidate.score ? `${candidate.score}/10` : 'N/A'}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-500">Status</div>
                      <span className={getStatusBadge(candidate.status)}>
                        {candidate.status}
                      </span>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-500">Date</div>
                      <div className="font-medium">{candidate.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Candidate Detail Modal */}
      {showDetail && selectedCandidate && (
        <CandidateDetail
          candidate={selectedCandidate}
          onClose={() => {
            setShowDetail(false);
            dispatch(selectCandidate(''));
          }}
        />
      )}
    </>
  );
};