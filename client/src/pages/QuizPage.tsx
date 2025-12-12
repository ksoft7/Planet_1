import { useState, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Suspense } from 'react';
import { Starfield } from '../components/Starfield';
import { getQuizSession, QuizQuestion } from '../data/quizQuestions';

function BackgroundScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <Starfield count={2000} depth={100} factor={4} />
    </>
  );
}

type QuizState = 'start' | 'playing' | 'result';

export function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>('start');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const startQuiz = () => {
    const newQuestions = getQuizSession(15);
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
    setScore(0);
    setAnswers([]);
    setQuizState('playing');
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showAnswer) return;
    
    setSelectedAnswer(answerIndex);
    setShowAnswer(true);
    
    const isCorrect = answerIndex === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswers(prev => [...prev, isCorrect]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else {
      setQuizState('result');
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="relative min-h-screen bg-slate-950">
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {quizState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-xl w-full bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-3xl">🪐</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-4">
                PLANETARY QUIZ
              </h1>
              <p className="text-white/70 mb-6">
                Test your knowledge of our solar system with 15 randomly selected questions from a pool of 200+ questions about planets, moons, and space exploration.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-2xl font-bold text-cyan-400">15</div>
                  <div className="text-xs text-white/60">Questions</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-2xl font-bold text-cyan-400">200+</div>
                  <div className="text-xs text-white/60">Question Pool</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-2xl font-bold text-cyan-400">4</div>
                  <div className="text-xs text-white/60">Options Each</div>
                </div>
              </div>
              <button
                onClick={startQuiz}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl text-white font-bold text-lg tracking-wide transition-all"
              >
                START QUIZ
              </button>
            </motion.div>
          )}

          {quizState === 'playing' && currentQuestion && (
            <motion.div
              key={`question-${currentQuestionIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-2xl w-full bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-cyan-400 font-medium">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <span className="text-white/60">
                  Score: {score}/{currentQuestionIndex + (showAnswer ? 1 : 0)}
                </span>
              </div>

              <div className="w-full bg-slate-800 rounded-full h-2 mb-8">
                <motion.div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <h2 className="text-xl md:text-2xl font-semibold text-white mb-8">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option, index) => {
                  let buttonClass = "w-full p-4 text-left rounded-xl border transition-all ";
                  
                  if (showAnswer) {
                    if (index === currentQuestion.correctAnswer) {
                      buttonClass += "bg-green-500/20 border-green-500 text-green-300";
                    } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                      buttonClass += "bg-red-500/20 border-red-500 text-red-300";
                    } else {
                      buttonClass += "bg-white/5 border-white/20 text-white/50";
                    }
                  } else {
                    buttonClass += "bg-white/5 hover:bg-white/10 border-white/20 hover:border-cyan-400/50 text-white cursor-pointer";
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showAnswer}
                      className={buttonClass}
                    >
                      <span className="font-medium mr-3 text-cyan-400">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {showAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  <div className={`p-4 rounded-xl ${
                    selectedAnswer === currentQuestion.correctAnswer 
                      ? 'bg-green-500/10 border border-green-500/30' 
                      : 'bg-amber-500/10 border border-amber-500/30'
                  }`}>
                    <p className={`font-medium mb-1 ${
                      selectedAnswer === currentQuestion.correctAnswer 
                        ? 'text-green-400' 
                        : 'text-amber-400'
                    }`}>
                      {selectedAnswer === currentQuestion.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
                    </p>
                    <p className="text-white/70 text-sm">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </motion.div>
              )}

              {showAnswer && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl text-white font-bold tracking-wide transition-all"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'NEXT QUESTION' : 'VIEW RESULTS'}
                </button>
              )}
            </motion.div>
          )}

          {quizState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-xl w-full bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30 text-center"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-4xl">
                  {score >= 12 ? '🏆' : score >= 8 ? '⭐' : score >= 5 ? '👍' : '📚'}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-white mb-2">
                Quiz Complete!
              </h1>
              
              <p className="text-5xl font-bold text-cyan-400 mb-2">
                {score}/{questions.length}
              </p>
              
              <p className="text-white/60 mb-8">
                {score >= 12 
                  ? "Amazing! You're a planetary expert!" 
                  : score >= 8 
                    ? "Great job! You know your planets well!" 
                    : score >= 5 
                      ? "Good effort! Keep exploring!" 
                      : "Keep learning about our amazing solar system!"}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {answers.map((correct, index) => (
                  <div
                    key={index}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      correct 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                        : 'bg-red-500/20 text-red-400 border border-red-500/50'
                    }`}
                  >
                    {index + 1}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={startQuiz}
                  className="flex-1 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl text-white font-bold tracking-wide transition-all"
                >
                  PLAY AGAIN
                </button>
                <Link
                  to="/planets"
                  className="flex-1 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-bold tracking-wide transition-all"
                >
                  EXPLORE PLANETS
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
