import { useSelector } from "react-redux";
import { GrLinkPrevious } from "react-icons/gr";
import { useNavigate } from "react-router-dom";

export default function StoryCard() {
  const { story, isLoading } = useSelector((state) => state.story);
  const navigate = useNavigate();

  if (isLoading) {
    return <div className="text-center text-gray-500 py-10">Loading story...</div>;
  }

  if (!story) {
    return <div className="text-center text-gray-400 py-10">No story selected</div>;
  }

  const [mainContent, moral] = story.content.split("Moral: ");

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 m-6 w-full mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/stories")}
          aria-label="Go back to stories"
          className="text-gray-700 flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-300 hover:scale-105 transform transition-transform"
        >
          <GrLinkPrevious className="text-lg" />
          <span className="font-medium">Back</span>
        </button>
        <h2 className="flex-1 text-4xl text-slate-700 font-semibold text-center mb-6">
          {story.title}
        </h2>
      </div>

      <hr />

      <div className="flex flex-col md:flex-row gap-6 p-6 m-6">
        {/* Image + Moral */}
        <div className="md:w-1/3 w-full">
          <img
            src={story.imageUrl}
            alt={story.title || "Story image"}
            className="w-auto h-auto rounded-lg mb-4 hover:scale-105 transition-transform"
          />
          {moral && (
            <div>
              <span className="text-lg font-bold">Moral:</span>
              <span className="mt-4 p-2 text-justify text-sm">{moral}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="md:w-2/3 w-full flex flex-col justify-items-start px-4 py-2 gap-4">
          <p className="text-gray-700 text-sm text-justify leading-relaxed">{mainContent}</p>
        </div>
      </div>
    </div>
  );
}