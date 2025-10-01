import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  startInterview,
  nextQuestion,
  pauseInterview,
  resumeInterview,
  endInterview,
  setCurrentAnswer,
  addChatMessage,
} from '../store/slices/interviewSlice';
import { updateCandidate } from '../store/slices/candidatesSlice';
import { openaiService } from '../services/openaiService';
import { Question, Answer, ChatMessage } from '../types';

export const useInterview = () => {
  const dispatch = useAppDispatch();
  const { currentSession, chatMessages, currentAnswer, isWaitingForAI } = useAppSelector(state => state.interview);
  const { candidates } = useAppSelector(state => state.candidates);

  // Start new interview
  const handleStartInterview = useCallback(async (candidateId: string) => {
    try {
      // Generate questions using OpenAI
      const easyQuestions = await openaiService.generateQuestions('Easy', 2);
      const mediumQuestions = await openaiService.generateQuestions('Medium', 2);
      const hardQuestions = await openaiService.generateQuestions('Hard', 2);

      const allQuestions: Question[] = [...easyQuestions, ...mediumQuestions, ...hardQuestions];

      dispatch(startInterview({ candidateId, questions: allQuestions }));

      // Add welcome message
      const welcomeMessage: ChatMessage = {
        id: `msg_${Date.now()}`,
        type: 'system',
        content: 'Welcome to your AI interview! You will be asked 6 questions: 2 Easy, 2 Medium, and 2 Hard. Good luck!',
        timestamp: new Date(),
      };
      dispatch(addChatMessage(welcomeMessage));

      // Show first question
      setTimeout(() => {
        const firstQuestion: ChatMessage = {
          id: `msg_${Date.now()}_q1`,
          type: 'ai',
          content: allQuestions[0].question,
          timestamp: new Date(),
        };
        dispatch(addChatMessage(firstQuestion));
      }, 1000);

    } catch (error) {
      console.error('Error starting interview:', error);
    }
  }, [dispatch]);

  // Submit answer and move to next question
  const handleSubmitAnswer = useCallback(async () => {
    if (!currentSession || !currentAnswer.trim()) return;

    const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
    if (!currentQuestion) return;

    // Add user answer to chat
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}_answer`,
      type: 'user',
      content: currentAnswer,
      timestamp: new Date(),
    };
    dispatch(addChatMessage(userMessage));

    try {
      // Evaluate answer using OpenAI
      const evaluation = await openaiService.evaluateAnswer(
        currentQuestion.question,
        currentAnswer,
        currentQuestion.difficulty,
        currentQuestion.duration - 10 // Assume 10 seconds used for demo
      );

      // Create answer object
      const answer: Answer = {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        answer: currentAnswer,
        score: evaluation.score,
        difficulty: currentQuestion.difficulty,
        timeUsed: currentQuestion.duration - 10,
        aiEvaluation: evaluation.feedback,
      };

      // Update candidate with answer
      const candidate = candidates.find(c => c.id === currentSession.candidateId);
      if (candidate) {
        const updatedCandidate = {
          ...candidate,
          answers: [...candidate.answers, answer],
          status: currentSession.currentQuestionIndex + 1 >= currentSession.questions.length ? 'Completed' as const : 'In Progress' as const,
        };
        dispatch(updateCandidate(updatedCandidate));
      }

      // Move to next question or end interview
      if (currentSession.currentQuestionIndex + 1 >= currentSession.questions.length) {
        dispatch(endInterview());

        // Generate final feedback
        const allAnswers = candidate?.answers ? [...candidate.answers, answer] : [answer];
        const finalFeedback = await openaiService.generateFinalFeedback(allAnswers);

        const completionMessage: ChatMessage = {
          id: `msg_${Date.now()}_complete`,
          type: 'system',
          content: `Interview completed! ${finalFeedback}`,
          timestamp: new Date(),
        };
        dispatch(addChatMessage(completionMessage));
      } else {
        dispatch(nextQuestion());

        // Show next question after a delay
        setTimeout(() => {
          const nextQ = currentSession.questions[currentSession.currentQuestionIndex + 1];
          if (nextQ) {
            const nextMessage: ChatMessage = {
              id: `msg_${Date.now()}_next`,
              type: 'ai',
              content: nextQ.question,
              timestamp: new Date(),
            };
            dispatch(addChatMessage(nextMessage));
          }
        }, 2000);
      }

    } catch (error) {
      console.error('Error processing answer:', error);
    }
  }, [currentSession, currentAnswer, dispatch, candidates]);

  // Update current answer
  const handleAnswerChange = useCallback((answer: string) => {
    dispatch(setCurrentAnswer(answer));
  }, [dispatch]);

  // Pause interview
  const handlePauseInterview = useCallback(() => {
    dispatch(pauseInterview());
  }, [dispatch]);

  // Resume interview
  const handleResumeInterview = useCallback(() => {
    dispatch(resumeInterview());
  }, [dispatch]);

  // Get current question
  const getCurrentQuestion = useCallback((): Question | null => {
    if (!currentSession) return null;
    return currentSession.questions[currentSession.currentQuestionIndex] || null;
  }, [currentSession]);

  // Get interview progress
  const getProgress = useCallback((): number => {
    if (!currentSession) return 0;
    return (currentSession.currentQuestionIndex / currentSession.questions.length) * 100;
  }, [currentSession]);

  return {
    currentSession,
    chatMessages,
    currentAnswer,
    isWaitingForAI,
    startInterview: handleStartInterview,
    submitAnswer: handleSubmitAnswer,
    updateAnswer: handleAnswerChange,
    pauseInterview: handlePauseInterview,
    resumeInterview: handleResumeInterview,
    getCurrentQuestion,
    getProgress,
  };
};