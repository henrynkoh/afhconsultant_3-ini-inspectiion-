import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AFH Consultant Training Curriculum
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Comprehensive Training for Adult Family Home Consultants & Advisors
          </p>
          <p className="text-lg text-gray-500">
            Master WAC compliance, inspection preparation, and best practices
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">About This Curriculum</h2>
          <p className="text-gray-700 mb-4">
            This comprehensive curriculum is designed to train prospective consultants, advisors, and concierges 
            who will guide clients through the complete process of preparing and operating an Adult Family Home 
            (AFH) in compliance with Washington Administrative Code (WAC) regulations and best practices.
          </p>
          <p className="text-gray-700 mb-4">
            The curriculum provides detailed, practical, cookbook-like guidance covering every aspect of the 
            AFH Initial Inspection Preparation Checklist, ensuring consultants can provide expert advice on 
            compliance, regulations, and operational excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link 
            href="/curriculum"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-primary-700 mb-2">📚 Full Curriculum</h3>
            <p className="text-gray-600">
              Complete step-by-step guide through all checklist sections with detailed explanations
            </p>
          </Link>

          <Link 
            href="/checklist"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-primary-700 mb-2">✅ Inspection Checklist</h3>
            <p className="text-gray-600">
              Interactive checklist covering all requirements for initial inspection preparation
            </p>
          </Link>

          <Link 
            href="/questions"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-primary-700 mb-2">❓ Top 100 Questions</h3>
            <p className="text-gray-600">
              Comprehensive question bank with answers based on WAC, RCW, and best practices
            </p>
          </Link>

          <Link 
            href="/quiz"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-primary-700 mb-2">📝 Practice Quiz</h3>
            <p className="text-gray-600">
              Test your knowledge with interactive quizzes covering key compliance topics
            </p>
          </Link>
        </div>

        <div className="bg-blue-50 border-l-4 border-primary-500 p-6 rounded">
          <h3 className="text-lg font-semibold text-primary-800 mb-2">Key Learning Objectives</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Understand all WAC 388-76 requirements for AFH initial inspection</li>
            <li>Learn how to interpret and apply regulations in practical scenarios</li>
            <li>Master the art of selecting correct answers based on WAC, RCW, and best practices</li>
            <li>Develop expertise in guiding clients through compliance preparation</li>
            <li>Gain confidence in explaining regulations logically and reasonably</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

