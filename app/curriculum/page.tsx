'use client'

import { useState } from 'react'
import { checklistData, categories } from '@/data/checklist'

export default function CurriculumPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  const filteredItems = selectedCategory
    ? checklistData.filter(item => item.category === selectedCategory)
    : checklistData

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complete AFH Consultant Training Curriculum
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Comprehensive guide covering all aspects of the AFH Initial Inspection Preparation Checklist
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
              All Categories
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Curriculum Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">
                        {item.wacReference}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedItems.has(item.id) ? 'rotate-180' : ''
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

              {expandedItems.has(item.id) && (
                <div className="px-6 pb-6 border-t border-gray-200 pt-4 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {item.requirements.map((req, idx) => (
                        <li key={idx} className="text-sm">{req}</li>
                      ))}
                    </ul>
                  </div>

                  {item.bestPractices && item.bestPractices.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-green-700 mb-2">Best Practices:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {item.bestPractices.map((practice, idx) => (
                          <li key={idx} className="text-sm">{practice}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.commonMistakes && item.commonMistakes.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-red-700 mb-2">Common Mistakes:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {item.commonMistakes.map((mistake, idx) => (
                          <li key={idx} className="text-sm">{mistake}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      <strong>WAC Reference:</strong> {item.wacReference}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

