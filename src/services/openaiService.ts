import { OpenAI } from 'openai';
import { Question, Answer } from '../types';

// OpenAI API configuration
const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Note: For production, use a backend proxy
});

export class OpenAIService {
  private static instance: OpenAIService;

  private constructor() {}

  public static getInstance(): OpenAIService {
    if (!OpenAIService.instance) {
      OpenAIService.instance = new OpenAIService();
    }
    return OpenAIService.instance;
  }

  /**
   * Generate interview questions based on difficulty level
   */
  async generateQuestions(
    difficulty: 'Easy' | 'Medium' | 'Hard',
    count: number = 2,
    role: string = 'Full Stack Developer'
  ): Promise<Question[]> {
    try {
      const prompt = this.buildQuestionPrompt(difficulty, count, role);

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert technical interviewer specializing in full-stack development. Generate realistic interview questions that test practical knowledge.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No content received from OpenAI');

      return this.parseQuestionsResponse(content, difficulty);
    } catch (error) {
      console.error('Error generating questions:', error);
      return this.getFallbackQuestions(difficulty, count);
    }
  }

  /**
   * Evaluate candidate's answer using AI
   */
  async evaluateAnswer(
    question: string,
    answer: string,
    difficulty: string,
    timeUsed: number
  ): Promise<{ score: number; feedback: string }> {
    try {
      const prompt = this.buildEvaluationPrompt(question, answer, difficulty, timeUsed);

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert technical interviewer. Evaluate answers objectively on a scale of 1-10 considering technical accuracy, clarity, and completeness.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.3,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No evaluation received from OpenAI');

      return this.parseEvaluationResponse(content);
    } catch (error) {
      console.error('Error evaluating answer:', error);
      return this.getFallbackEvaluation(answer);
    }
  }

  /**
   * Generate personalized feedback for candidate
   */
  async generateFinalFeedback(answers: Answer[]): Promise<string> {
    try {
      const prompt = this.buildFeedbackPrompt(answers);

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a senior technical interviewer providing constructive feedback to candidates. Be encouraging while highlighting areas for improvement.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 400,
        temperature: 0.6,
      });

      return response.choices[0]?.message?.content || 'Unable to generate feedback at this time.';
    } catch (error) {
      console.error('Error generating feedback:', error);
      return this.getFallbackFeedback(answers);
    }
  }

  /**
   * Build prompt for question generation
   */
  private buildQuestionPrompt(difficulty: string, count: number, role: string): string {
    const difficultyGuide = {
      Easy: 'Basic concepts, syntax, fundamental principles',
      Medium: 'Practical application, problem-solving, best practices',
      Hard: 'Complex scenarios, architecture decisions, optimization'
    };

    return `Generate ${count} ${difficulty.toLowerCase()} level interview questions for a ${role} position.

Difficulty: ${difficulty} - ${difficultyGuide[difficulty as keyof typeof difficultyGuide]}

Focus areas:
- React.js (hooks, state management, lifecycle)
- Node.js (API development, middleware, database integration)
- JavaScript (ES6+, async/await, closures)
- Databases (SQL/NoSQL, design, optimization)
- System design (scalability, architecture patterns)

Format your response as JSON array:
[
  {
    "question": "Your question here",
    "topic": "React/Node/JavaScript/Database/System Design",
    "expectedDuration": ${difficulty === 'Easy' ? 20 : difficulty === 'Medium' ? 60 : 120}
  }
]`;
  }

  /**
   * Build prompt for answer evaluation
   */
  private buildEvaluationPrompt(question: string, answer: string, difficulty: string, timeUsed: number): string {
    return `Evaluate this interview answer:

Question (${difficulty}): ${question}
Answer: ${answer}
Time used: ${timeUsed} seconds

Criteria:
- Technical accuracy (40%)
- Clarity of explanation (30%)
- Completeness (20%)  
- Time efficiency (10%)

Provide response in JSON format:
{
  "score": 1-10,
  "feedback": "Brief constructive feedback (max 100 words)"
}`;
  }

  /**
   * Build prompt for final feedback
   */
  private buildFeedbackPrompt(answers: Answer[]): string {
    const answersSummary = answers.map(a => 
      `Q: ${a.question}\nA: ${a.answer}\nScore: ${a.score}/10\n`
    ).join('\n');

    return `Based on these interview answers, provide overall feedback:

${answersSummary}

Average Score: ${(answers.reduce((sum, a) => sum + a.score, 0) / answers.length).toFixed(1)}/10

Provide constructive feedback covering:
1. Strengths demonstrated
2. Areas for improvement  
3. Specific recommendations
4. Overall assessment

Keep it encouraging and actionable (max 200 words).`;
  }

  /**
   * Parse questions response from OpenAI
   */
  private parseQuestionsResponse(content: string, difficulty: string): Question[] {
    try {
      const parsed = JSON.parse(content);
      return parsed.map((q: any, index: number) => ({
        id: `ai_${difficulty.toLowerCase()}_${Date.now()}_${index}`,
        question: q.question,
        difficulty: difficulty as 'Easy' | 'Medium' | 'Hard',
        duration: q.expectedDuration || (difficulty === 'Easy' ? 20 : difficulty === 'Medium' ? 60 : 120),
        topic: q.topic || 'General',
        aiGenerated: true,
      }));
    } catch (error) {
      console.error('Error parsing questions:', error);
      return this.getFallbackQuestions(difficulty as 'Easy' | 'Medium' | 'Hard', 2);
    }
  }

  /**
   * Parse evaluation response from OpenAI
   */
  private parseEvaluationResponse(content: string): { score: number; feedback: string } {
    try {
      const parsed = JSON.parse(content);
      return {
        score: Math.max(1, Math.min(10, parsed.score || 5)),
        feedback: parsed.feedback || 'No specific feedback available.'
      };
    } catch (error) {
      return this.getFallbackEvaluation('');
    }
  }

  /**
   * Fallback questions when API fails
   */
  private getFallbackQuestions(difficulty: 'Easy' | 'Medium' | 'Hard', count: number): Question[] {
    const fallbackQuestions = {
      Easy: [
        'What is the difference between let, const, and var in JavaScript?',
        'Explain what React components are and how they work.',
        'What is the purpose of the useState hook?',
        'How do you handle events in React?'
      ],
      Medium: [
        'Explain the concept of closures in JavaScript.',
        'How does Redux work for state management?',
        'What are the differences between SQL and NoSQL databases?',
        'Explain RESTful API principles.'
      ],
      Hard: [
        'Design a scalable architecture for a social media platform.',
        'How would you implement real-time chat functionality?',
        'Explain database sharding and when to use it.',
        'Describe your approach to handling high-traffic scenarios.'
      ]
    };

    return fallbackQuestions[difficulty].slice(0, count).map((q, index) => ({
      id: `fallback_${difficulty.toLowerCase()}_${index}`,
      question: q,
      difficulty,
      duration: difficulty === 'Easy' ? 20 : difficulty === 'Medium' ? 60 : 120,
      topic: 'General',
      aiGenerated: false,
    }));
  }

  /**
   * Fallback evaluation when API fails
   */
  private getFallbackEvaluation(answer: string): { score: number; feedback: string } {
    const score = answer.length > 100 ? 7 : answer.length > 50 ? 5 : 3;
    return {
      score,
      feedback: 'Unable to provide AI evaluation. Answer recorded for manual review.'
    };
  }

  /**
   * Fallback feedback when API fails
   */
  private getFallbackFeedback(answers: Answer[]): string {
    const avgScore = answers.reduce((sum, a) => sum + a.score, 0) / answers.length;

    if (avgScore >= 8) {
      return 'Excellent performance! You demonstrated strong technical knowledge and clear communication skills.';
    } else if (avgScore >= 6) {
      return 'Good performance overall. Continue practicing technical concepts and aim for more detailed explanations.';
    } else {
      return 'Thank you for completing the interview. Consider reviewing fundamental concepts and practicing more technical questions.';
    }
  }
}

export const openaiService = OpenAIService.getInstance();