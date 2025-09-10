export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kanban Project Management
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Modern project management built with Next.js, TypeScript, and Tailwind CSS
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Welcome to Your Kanban Board
            </h2>
            <p className="text-gray-600 mb-6">
              This is the foundation for a modern Kanban project management application. 
              More features coming soon!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">📋 Task Management</h3>
                <p className="text-blue-700">Create, organize, and track tasks with ease</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">👥 Team Collaboration</h3>
                <p className="text-green-700">Work together with your team in real-time</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-2">📊 Analytics</h3>
                <p className="text-purple-700">Track progress and productivity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}