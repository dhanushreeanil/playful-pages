import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStories, fetchStory } from "../../Slices/storySlice";
import { useNavigate } from "react-router-dom";
import Story from "./Story";
import PaginationControls from "./PaginationControls";
import { TbSearch } from "react-icons/tb";
import { useEffect } from "react";


const StoryList = () => {
  const stories = useSelector((state) =>{
    return state.story.data
  })
  const dispatch = useDispatch();

  useEffect(() =>{
    dispatch(fetchStories())
  },[])

  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(9);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter + pagination
  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.ceil(filteredStories.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const currentStories = filteredStories.slice(startIndex, startIndex + cardsPerPage);

  // sort 
  const [sort, setSort] = useState("")
  // const ascending = stories.sort((a,b) =>{ a.title.toLowerCase() - b.title.toLowerCase() })



  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-5xl font-bold m-4 p-4 text-center bg-clip-text text-transparent bg-gradient-to-t from-[#ff0084] to-[#33001b]">
        Meaningful stories for Every Milestone
      </h2>
      <hr />
      <div className="flex flex-row sm:flex-col md:flex-col lg:flex-row justify-between items-center gap-4 mt-6">
       
        {/* Search bar with icon */}
        <div className="flex items-center border rounded-lg px-2 focus-within:ring-2 focus-within:ring-pink-500">
          <TbSearch className="text-gray-500 w-5 h-5 mr-2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search stories..."
            className="px-2 py-2 w-64 focus:outline-none"
          />
        </div>

        {/* Dropdown selector */}
        <div className="flex items-center">
          <label className="mr-2 font-medium">Stories/page:</label>
          <select
            value={cardsPerPage}
            onChange={(e) => {
              setCardsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={3}>3</option>
            <option value={6}>6</option>
            <option value={9}>9</option>
            <option value={12}>12</option>
          </select>
        </div>
      </div>

      {/* filter alphabetically, stories by words length  */}
      <div className="flex items-center">
        <select
          id="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select sort order</option>
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
          <option value="lessThan300">Less than 300 words</option>
          <option value="greaterThan300">Greater than 300 words</option>
        </select>
      </div>

      
      {/* Grid of stories */}
      <div className="flex justify-center mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentStories.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              No stories found. Try a different search ✨
            </p>
          ) : (
            currentStories.map((story) => (
              <Story key={story._id} story={story} />
            ))
          )}
        </div>
      </div>

      {/* Pagination controls */}
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default StoryList;