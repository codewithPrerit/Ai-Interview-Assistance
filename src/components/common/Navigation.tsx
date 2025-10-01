import React from 'react';
import { useAppSelector, useAppDispatch } from '../../store';
import { setCurrentTab } from '../../store/slices/uiSlice';
import { Button } from '../ui/button';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

export const Navigation: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentTab } = useAppSelector(state => state.ui);

  const handleTabChange = (tab: 'interviewee' | 'interviewer') => {
    dispatch(setCurrentTab(tab));
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">
              🚀 AI Interview Assistant
            </h1>
            <span className="text-sm text-gray-500 bg-blue-50 px-2 py-1 rounded">
              React + TypeScript + Redux
            </span>
          </div>

          <Tabs value={currentTab} onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="interviewee" className="flex items-center space-x-2">
                <span>👤</span>
                <span>Candidate Portal</span>
              </TabsTrigger>
              <TabsTrigger value="interviewer" className="flex items-center space-x-2">
                <span>👥</span>
                <span>HR Dashboard</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>API Connected</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};