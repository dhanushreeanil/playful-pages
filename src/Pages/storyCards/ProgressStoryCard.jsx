export default function ProgressStoryCard({ title, progress }) {
  return (
    <div className="bg-gradient-to-r from-purple-400 to-indigo-500 text-white rounded-lg p-6 shadow-lg">
      <h3 className="text-xl font-bold">{title}</h3>
      <div className="mt-4">
        <div className="w-full bg-white/30 rounded-full h-3">
          <div
            className="bg-green-400 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="mt-2 text-sm">Progress: {progress}%</p>
      </div>
    </div>
  );
}