import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Plan Your Perfect Trip
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-powered travel itinerary planning with interactive maps, calendar views,
          and drag-and-drop organization. Make your travel planning effortless.
        </p>

        <div className="flex gap-4 justify-center mb-16">
          <Link
            href="/create"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Create Your First Trip
          </Link>
          <Link
            href="/trips"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            View My Trips
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold mb-2">AI-Powered Suggestions</h3>
            <p className="text-gray-600">
              Get personalized attraction recommendations based on your preferences and interests.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-lg font-semibold mb-2">Interactive Maps</h3>
            <p className="text-gray-600">
              Visualize your itinerary on interactive maps with geo-located attractions.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-semibold mb-2">Flexible Planning</h3>
            <p className="text-gray-600">
              Organize your trip with calendar views and drag-and-drop scheduling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
