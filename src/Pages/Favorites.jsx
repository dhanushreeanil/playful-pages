import { useSelector } from "react-redux";
import Story from "./storyCards/Story";

export default function FavoritesList() {
  const favorites = useSelector(state => state.story.favorites);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-pink-600">
        Your Favorite Stories
      </h2>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">
          No favorites yet. Tap the heart icon to add some!
        </p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {favorites.map(story => (
            <Story key={story._id} story={story} />
          ))}
        </div>
      )}
    </div>
  );
}