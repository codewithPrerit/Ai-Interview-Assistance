// Core Types
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  skills: string;
  position: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  score?: number;
  date: string;
  startTime?: Date;
  endTime?: Date;
  answers: Answer[];
  resumeText?: string;
  resumeFile?: File;
}

export interface Question {
  id: string;
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: number;
  topic: string;
  aiGenerated: boolean;
}

export interface Answer {
  questionId: string;
  question: string;
  answer: string;
  score: number;
  difficulty: string;
  timeUsed: number;
  aiEvaluation?: string;
}

export interface InterviewSession {
  candidateId: string;
  questions: Question[];
  currentQuestionIndex: number;
  isActive: boolean;
  isPaused: boolean;
  startTime?: Date;
  endTime?: Date;
}

export interface TimerState {
  timeLeft: number;
  isRunning: boolean;
  isPaused: boolean;
  totalTime: number;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
}

export interface AppState {
  candidates: Candidate[];
  currentInterview: InterviewSession | null;
  timer: TimerState;
  chatMessages: ChatMessage[];
  ui: {
    currentTab: 'interviewee' | 'interviewer';
    isLoading: boolean;
    error: string | null;
    showWelcomeBack: boolean;
  };
}

// API Types
export interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export interface FileUploadResult {
  success: boolean;
  text?: string;
  error?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}