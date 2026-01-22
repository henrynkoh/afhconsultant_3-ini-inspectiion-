'use client'

import { useState, useEffect } from 'react'
import { questions } from '@/data/questions'

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set())
  const [quizQuestions, setQuizQuestions] = useState(questions.slice(0, 20))
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [results, setResults] = useState<Array<{ question: string; correct: boolean; selected: number; correctAnswer: number }>>([])

  const startQuiz = () => {
    // Randomly select 20 questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    setQuizQuestions(shuffled.slice(0, 20))
    setQuizStarted(true)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Set())
    setResults([])
    setQuizCompleted(false)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const currentQuestion = quizQuestions[currentQuestionIndex]
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    setResults([
      ...results,
      {
        question: currentQuestion.question,
        correct: isCorrect,
        selected: selectedAnswer,
        correctAnswer: currentQuestion.correctAnswer
      }
    ])

    if (isCorrect) {
      setScore(score + 1)
    }

    setShowResult(true)
    setAnsweredQuestions(new Set([...answeredQuestions, currentQuestionIndex]))
  }

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const currentQuestion = quizQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100
  const percentage = Math.round((score / (currentQuestionIndex + 1)) * 100)

  if (!quizStarted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AFH Compliance Practice Quiz
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Test your knowledge with 20 randomly selected questions covering WAC regulations and best practices
          </p>
          <button
            onClick={startQuiz}
            className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Start Quiz
          </button>
        </div>
      </div>
    )
  }

  if (quizCompleted) {
    const finalPercentage = Math.round((score / quizQuestions.length) * 100)
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Quiz Complete!</h1>
            <div className="text-6xl font-bold text-primary-600 mb-4">
              {score} / {quizQuestions.length}
            </div>
            <div className="text-2xl font-semibold text-gray-700 mb-8">
              {finalPercentage}% Correct
            </div>
            <button
              onClick={startQuiz}
              className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Take Another Quiz
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Review Your Answers</h2>
            {results.map((result, idx) => {
              const question = quizQuestions[idx]
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-lg shadow-md p-6 border-2 ${
                    result.correct ? 'border-green-500' : 'border-red-500'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-500">Question {idx + 1}</span>
                    <span className={`text-sm font-semibold px-3 py-1 rounded ${
                      result.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {result.correct ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-3">{question.question}</h3>
                  <div className="space-y-2">
                    {question.options.map((option, optIdx) => (
                      <div
                        key={optIdx}
                        className={`p-2 rounded ${
                          optIdx === result.correctAnswer
                            ? 'bg-green-100 border-2 border-green-500'
                            : optIdx === result.selected && !result.correct
                            ? 'bg-red-100 border-2 border-red-500'
                            : 'bg-gray-50'
                        }`}
                      >
                        <span className="font-medium">
                          {String.fromCharCode(65 + optIdx)}. {option}
                        </span>
                        {optIdx === result.correctAnswer && (
                          <span className="ml-2 text-green-700 font-semibold">✓ Correct Answer</span>
                        )}
                        {optIdx === result.selected && !result.correct && optIdx !== result.correctAnswer && (
                          <span className="ml-2 text-red-700 font-semibold">✗ Your Answer</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <strong>Explanation:</strong> {question.explanation}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      <strong>WAC Reference:</strong> {question.wacReference}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </span>
            <span className="text-sm font-medium text-primary-600">
              Score: {score} / {currentQuestionIndex + 1} ({percentage}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-primary-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-semibold px-2 py-1 rounded ${
              currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {currentQuestion.difficulty.toUpperCase()}
            </span>
            <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
              {currentQuestion.category}
            </span>
            <span className="text-xs text-gray-500 font-mono">
              {currentQuestion.wacReference}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedAnswer === index
                    ? showResult
                      ? index === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-primary-500 bg-primary-50'
                    : showResult && index === currentQuestion.correctAnswer
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span className="font-medium">
                  {String.fromCharCode(65 + index)}. {option}
                </span>
                {showResult && index === currentQuestion.correctAnswer && (
                  <span className="ml-2 text-green-700 font-semibold">✓ Correct</span>
                )}
                {showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                  <span className="ml-2 text-red-700 font-semibold">✗ Incorrect</span>
                )}
              </button>
            ))}
          </div>

          {showResult && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Explanation:</h3>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => {
                if (currentQuestionIndex > 0) {
                  setCurrentQuestionIndex(currentQuestionIndex - 1)
                  setSelectedAnswer(null)
                  setShowResult(false)
                }
              }}
              disabled={currentQuestionIndex === 0}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            {!showResult ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                {currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

