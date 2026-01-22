'use client'

import { useState } from 'react'
import { checklistData, categories } from '@/data/checklist'

export default function ChecklistPage() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setCheckedItems(newChecked)
  }

  const filteredItems = selectedCategory
    ? checklistData.filter(item => item.category === selectedCategory)
    : checklistData

  const categoryCounts = categories.map(category => {
    const items = checklistData.filter(item => item.category === category)
    const checked = items.filter(item => checkedItems.has(item.id)).length
    return { category, total: items.length, checked }
  })

  const totalChecked = checkedItems.size
  const totalItems = checklistData.length
  const progress = totalItems > 0 ? Math.round((totalChecked / totalItems) * 100) : 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AFH Initial Inspection Preparation Checklist
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Interactive checklist to track your preparation progress
          </p>

          {/* Progress Bar */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-semibold text-gray-900">
                Overall Progress
              </span>
              <span className="text-lg font-semibold text-primary-600">
                {totalChecked} / {totalItems} ({progress}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-primary-600 h-4 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Category Progress */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {categoryCounts.map(({ category, total, checked }) => {
              const catProgress = total > 0 ? Math.round((checked / total) * 100) : 0
              return (
                <div key={category} className="bg-white rounded-lg shadow p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900 text-sm">{category}</span>
                    <span className="text-sm text-gray-600">{checked}/{total}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        catProgress === 100 ? 'bg-green-500' : 'bg-primary-500'
                      }`}
                      style={{ width: `${catProgress}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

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

        {/* Checklist Items */}
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-lg shadow-md border-2 transition-all ${
                checkedItems.has(item.id)
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <label className="flex items-start p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checkedItems.has(item.id)}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 mr-4 w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">
                      {item.wacReference}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </label>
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

