export default function TripPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        AI Travel Planner
      </h1>

      <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow">
        <input
          type="text"
          placeholder="Destination"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="number"
          placeholder="Number of Days"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="number"
          placeholder="Budget"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded mb-6">
          Generate Trip Plan
        </button>

        <div className="bg-blue-50 p-4 rounded">
          <h2 className="text-xl font-bold mb-2">
            Sample Itinerary
          </h2>

          <p>Day 1: Explore local attractions</p>
          <p>Day 2: Visit historical places</p>
          <p>Day 3: Shopping and food tour</p>
        </div>
      </div>
    </div>
  );
}