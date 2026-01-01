
export default function FlipStoryCard({ story }) {
  // Safely extract moral
  const moralMatch = story?.content?.match(/Moral:\s*(.*)/);
  const moral = moralMatch ? moralMatch[1] : "Not provided";

  if (!story) {
    return (
      <div className="text-center text-gray-500 py-10">
        No story selected
      </div>
    );
  }

  return (
    <div className="group perspective w-80 h-64 mx-auto">
      <div className="relative preserve-3d duration-700 group-hover:rotate-y-180">
        
        {/* Front side */}
        <div className="absolute backface-hidden bg-white rounded-lg shadow w-full h-full flex flex-col items-center justify-center p-4">
          <img
            src={story.imageUrl}
            alt={story.title || "Story image"}
            className="w-full h-32 object-cover rounded-lg mb-3"
          />
          <h3 className="text-lg font-semibold text-blue-600 text-center">
            {story.title}
          </h3>
        </div>

        {/* Back side */}
        <div className="absolute rotate-y-180 backface-hidden bg-yellow-100 rounded-lg shadow w-full h-full flex flex-col items-center justify-center p-4">
          {/* <p className="text-gray-700 text-sm mb-3">{story.content}</p> */}
          <span className="font-semibold text-pink-600">Moral: {moral}</span>
        </div>
      </div>
    </div>
  );
}