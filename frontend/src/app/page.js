import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-blue-700 mb-4">
        AI Travel Planner
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Plan your dream trip with AI
      </p>

      <div className="flex gap-4">
        <Link href="/login">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}