
import axios from "../Config/axios"; 

const PlayButton = ({ text }) => {
  const handlePlay = async () => {
    try {
      const res = await axios.get("/tts", {
        params:  { text } ,
        responseType: "blob", // ensures binary audio
      });

      // Check if response is actually audio
      if (res.data.type !== "audio/mpeg") {
        const errorText = await res.data.text();
        console.error("Playback failed:", errorText);
        return;
      }

      const url = URL.createObjectURL(res.data);
      const audio = new Audio(url);

      // Clean up after playback
      audio.onended = () => URL.revokeObjectURL(url);

      await audio.play();
      console.log("Audio playing...");
    } catch (err) {
      console.error("Playback failed:", err.response?.data || err.message);
    }
  };

  return (
    <button
      onClick={handlePlay}
      className="px-4 py-2 bg-blue-300 text-white rounded-lg cursor-pointer"
    >
      🔊 Play
    </button>
  );
};

export default PlayButton;