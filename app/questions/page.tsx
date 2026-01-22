'use client'

import { useState } from 'react'
import { questions, questionCategories } from '@/data/questions'

export default function QuestionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())

  const toggleQuestion = (id: string) => {
    const newExpanded = new Set(expandedQuestions)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedQuestions(newExpanded)
  }

  const filteredQuestions = selectedCategory
    ? questions.filter(q => q.category === selectedCategory)
    : questions

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Top 100 AFH Admin Training Questions
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Comprehensive question bank covering WAC regulations, RCW requirements, and best practices
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Total Questions: {questions.length} | Click on any question to view the answer and explanation
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === null
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Categories ({questions.length})
            </button>
            {questionCategories.map(category => {
              const count = questions.filter(q => q.category === category).length
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleQuestion(question.id)}
                className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-semibold text-gray-500">
                        Q{index + 1}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        difficultyColors[question.difficulty]
                      }`}>
                        {question.difficulty.toUpperCase()}
                      </span>
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                        {question.category}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">
                        {question.wacReference}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {question.question}
                    </h3>
                    <div className="space-y-1">
                      {question.options.map((option, optIdx) => (
                        <div
                          key={optIdx}
                          className={`text-sm pl-4 ${
                            optIdx === question.correctAnswer
                              ? 'text-green-700 font-medium'
                              : 'text-gray-600'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {option}
                          {optIdx === question.correctAnswer && (
                            <span className="ml-2 text-green-600">✓ Correct</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ml-4 flex-shrink-0 ${
                      expandedQuestions.has(question.id) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              {expandedQuestions.has(question.id) && (
                <div className="px-6 pb-6 border-t border-gray-200 pt-4 bg-gray-50">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Correct Answer:</h4>
                      <p className="text-green-700 font-medium">
                        {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Explanation:</h4>
                      <p className="text-gray-700">{question.explanation}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-300">
                      <p className="text-xs text-gray-500">
                        <strong>WAC Reference:</strong> {question.wacReference}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredQuestions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No questions found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

