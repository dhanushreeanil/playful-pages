import { useDispatch, useSelector } from "react-redux";
import { favoriteStory, fetchStory } from "../../Slices/storySlice";
import { GoHeartFill } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { GoHeart } from "react-icons/go";

export default function StoryCard({ story }) {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const favorites = useSelector(state => state.story.favorites);
  const isFavorite = favorites.some(fav => fav._id === story._id);

  return (
    <div className="relative w-80 h-80 bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      {/* Favorite button */}
      <button
        onClick={() => dispatch(favoriteStory(story))}
        className="absolute top-2 right-1 text-xl transition-transform hover:scale-105"
        aria-label="Toggle favorite"
      >
        {isFavorite ? (
          <GoHeartFill className="text-red-500 hover:text-red-600 transition-colors" />
        ) : (
          <GoHeart className="text-gray-500 hover:text-gray-600 " />
        )}
      </button>
      <div className="w-64 h-64 overflow-hidden rounded-md cursor-pointer">
        <img
          onClick={() =>{ dispatch(fetchStory(story._id)); navigate(`/stories/${story._id}`) }}
          src={ story.imageUrl }
          alt={ story.title }
          className="w-full h-full object-cover transform transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>
      <h3 onClick={() =>{ dispatch(fetchStory(story._id)); navigate(`/stories/${story._id}`) }} className="pt-2 cursor-pointer text-sm font-semibold text-center line-clamp-2"> 
        {story.title}
      </h3>
    </div>
  );
}