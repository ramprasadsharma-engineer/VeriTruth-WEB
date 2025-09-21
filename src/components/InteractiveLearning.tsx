import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  Target,
  BookOpen,
  Zap,
  Star
} from 'lucide-react';

interface LearningModule {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  completed: boolean;
  score?: number;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  redFlags: string[];
}

export const InteractiveLearning = () => {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [userProgress, setUserProgress] = useState({
    totalModules: 5,
    completedModules: 2,
    totalPoints: 850,
    streak: 7,
    level: 3
  });

  const learningModules: LearningModule[] = [
    {
      id: 'whatsapp-forwards',
      title: 'WhatsApp Forward Detection',
      description: 'Learn to identify common patterns in viral misinformation',
      completed: true,
      score: 85,
      questions: [
        {
          id: 'q1',
          question: 'Which of these phrases is a common red flag in WhatsApp forwards?',
          options: [
            'According to latest research...',
            'Share this before it gets deleted!',
            'Published in medical journal...',
            'Government sources confirm...'
          ],
          correctAnswer: 1,
          explanation: 'Urgency tactics like "share before deleted" are classic manipulation techniques to bypass critical thinking.',
          redFlags: ['Urgency tactics', 'Fear of censorship', 'Emotional pressure']
        },
        {
          id: 'q2',
          question: 'What should you do when you receive a health claim on WhatsApp?',
          options: [
            'Share immediately to help others',
            'Forward only to close family',
            'Verify with medical sources first',
            'Add your own opinion and share'
          ],
          correctAnswer: 2,
          explanation: 'Always verify health claims with credible medical sources before sharing, as false medical information can be dangerous.',
          redFlags: ['Medical misinformation', 'Unverified health claims', 'Dangerous advice']
        }
      ]
    },
    {
      id: 'emotional-manipulation',
      title: 'Emotional Manipulation Tactics',
      description: 'Recognize how emotions are used to spread false information',
      completed: false,
      questions: [
        {
          id: 'q3',
          question: 'Content that uses extreme emotional language is likely to be:',
          options: [
            'More trustworthy because it shows passion',
            'Designed to bypass critical thinking',
            'From a credible news source',
            'Based on solid evidence'
          ],
          correctAnswer: 1,
          explanation: 'Extreme emotional language is often used to trigger quick sharing without verification, bypassing rational analysis.',
          redFlags: ['Emotional manipulation', 'Provocative language', 'Appeal to fear/anger']
        }
      ]
    },
    {
      id: 'source-verification',
      title: 'Source Credibility Assessment',
      description: 'Master the art of evaluating information sources',
      completed: false,
      questions: [
        {
          id: 'q4',
          question: 'Which source would be most credible for breaking news?',
          options: [
            'Anonymous blog post',
            'Social media influencer',
            'Established news organization',
            'WhatsApp group admin'
          ],
          correctAnswer: 2,
          explanation: 'Established news organizations have editorial standards, fact-checking processes, and accountability measures.',
          redFlags: ['Anonymous sources', 'Unverified accounts', 'No editorial oversight']
        }
      ]
    },
    {
      id: 'visual-misinformation',
      title: 'Visual Content Analysis',
      description: 'Detect manipulated images and misleading visuals',
      completed: false,
      questions: []
    },
    {
      id: 'cultural-context',
      title: 'Indian Misinformation Patterns',
      description: 'Understanding India-specific false information trends',
      completed: false,
      questions: []
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (selectedModule && answerIndex === selectedModule.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (selectedModule && currentQuestion < selectedModule.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Module completed
      const completedScore = Math.round((score / (selectedModule?.questions.length || 1)) * 100);
      const updatedModules = learningModules.map(module => 
        module.id === selectedModule?.id 
          ? { ...module, completed: true, score: completedScore }
          : module
      );
      
      // Update progress
      setUserProgress(prev => ({
        ...prev,
        completedModules: prev.completedModules + (selectedModule && !selectedModule.completed ? 1 : 0),
        totalPoints: prev.totalPoints + (completedScore * 2),
        streak: prev.streak + 1
      }));
      
      setSelectedModule(null);
      setCurrentQuestion(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const startModule = (module: LearningModule) => {
    setSelectedModule(module);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  if (selectedModule) {
    const question = selectedModule.questions[currentQuestion];
    const progress = ((currentQuestion + (showExplanation ? 1 : 0)) / selectedModule.questions.length) * 100;

    return (
      <Card className="p-6 glass">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">{selectedModule.title}</h3>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {selectedModule.questions.length}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setSelectedModule(null)}>
              Exit Module
            </Button>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium">{question.question}</h4>
            
            <div className="space-y-2">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant={
                    showExplanation
                      ? index === question.correctAnswer
                        ? "default"
                        : selectedAnswer === index
                          ? "destructive"
                          : "outline"
                      : selectedAnswer === index
                        ? "default"
                        : "outline"
                  }
                  className="w-full text-left justify-start h-auto p-4"
                  onClick={() => !showExplanation && handleAnswerSelect(index)}
                  disabled={showExplanation}
                >
                  <div className="flex items-center gap-3">
                    {showExplanation && (
                      <>
                        {index === question.correctAnswer && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                        {selectedAnswer === index && index !== question.correctAnswer && (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                      </>
                    )}
                    <span>{option}</span>
                  </div>
                </Button>
              ))}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className="space-y-4 p-4 rounded-lg bg-muted/30">
                <div className="flex items-start gap-3">
                  {selectedAnswer === question.correctAnswer ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                  )}
                  <div className="space-y-2">
                    <p className="font-medium">
                      {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Incorrect'}
                    </p>
                    <p className="text-sm text-muted-foreground">{question.explanation}</p>
                  </div>
                </div>

                {/* Red Flags */}
                <div className="space-y-2">
                  <p className="text-sm font-medium">Key Red Flags to Remember:</p>
                  <div className="flex flex-wrap gap-2">
                    {question.redFlags.map((flag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {flag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button onClick={handleNextQuestion} className="w-full">
                  {currentQuestion < selectedModule.questions.length - 1 ? 'Next Question' : 'Complete Module'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Progress Dashboard */}
      <Card className="p-6 glass">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Your Learning Progress
            </h3>
            <Badge className="gradient-primary text-white">
              Level {userProgress.level}
            </Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 rounded-lg bg-primary/10">
              <div className="text-2xl font-bold text-primary">{userProgress.completedModules}</div>
              <div className="text-xs text-muted-foreground">Modules Completed</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-trusted/10">
              <div className="text-2xl font-bold text-trusted">{userProgress.totalPoints}</div>
              <div className="text-xs text-muted-foreground">Points Earned</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-warning/10">
              <div className="text-2xl font-bold text-warning">{userProgress.streak}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-gradient-primary text-white">
              <div className="text-2xl font-bold">85%</div>
              <div className="text-xs opacity-90">Accuracy Rate</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round((userProgress.completedModules / userProgress.totalModules) * 100)}%</span>
            </div>
            <Progress 
              value={(userProgress.completedModules / userProgress.totalModules) * 100} 
              className="h-2" 
            />
          </div>
        </div>
      </Card>

      {/* Learning Modules */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Interactive Learning Modules
        </h3>

        <div className="grid gap-4">
          {learningModules.map((module) => (
            <Card key={module.id} className="p-4 glass hover-lift cursor-pointer transition-all">
              <div className="flex items-center justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      {module.completed ? (
                        <CheckCircle className="w-5 h-5 text-trusted" />
                      ) : (
                        <Brain className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{module.title}</h4>
                      <p className="text-sm text-muted-foreground">{module.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{module.questions.length} Questions</span>
                    {module.completed && module.score && (
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-warning" />
                        Score: {module.score}%
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {module.completed ? (
                    <Button variant="outline" size="sm" onClick={() => startModule(module)}>
                      <Trophy className="w-4 h-4 mr-2" />
                      Review
                    </Button>
                  ) : (
                    <Button 
                      size="sm" 
                      className="gradient-primary text-white"
                      onClick={() => startModule(module)}
                      disabled={module.questions.length === 0}
                    >
                      {module.questions.length === 0 ? (
                        "Coming Soon"
                      ) : (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          Start
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievement Section */}
      <Card className="p-6 glass gradient-primary text-white">
        <div className="text-center space-y-4">
          <Trophy className="w-12 h-12 mx-auto opacity-90" />
          <div>
            <h3 className="text-lg font-semibold">Become a Misinformation Detective!</h3>
            <p className="text-sm opacity-90">
              Complete all modules to earn the "Truth Guardian" badge and help protect your community
            </p>
          </div>
          <Button variant="secondary" size="sm">
            View All Achievements
          </Button>
        </div>
      </Card>
    </div>
  );
};