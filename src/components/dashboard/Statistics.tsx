import React from 'react';
import { useAppSelector } from '../../store';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export const Statistics: React.FC = () => {
  const { candidates } = useAppSelector(state => state.candidates);

  const stats = {
    total: candidates.length,
    completed: candidates.filter(c => c.status === 'Completed').length,
    inProgress: candidates.filter(c => c.status === 'In Progress').length,
    notStarted: candidates.filter(c => c.status === 'Not Started').length,
    averageScore: candidates.filter(c => c.score).reduce((acc, c) => acc + (c.score || 0), 0) / 
                 (candidates.filter(c => c.score).length || 1)
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
          <span className="text-2xl">👥</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.total}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed</CardTitle>
          <span className="text-2xl">✅</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          <span className="text-2xl">⏳</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Not Started</CardTitle>
          <span className="text-2xl">⭕</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-gray-600">{stats.notStarted}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
          <span className="text-2xl">📊</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">
            {stats.averageScore.toFixed(1)}/10
          </div>
        </CardContent>
      </Card>
    </div>
  );
};