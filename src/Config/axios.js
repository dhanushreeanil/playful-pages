import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3333",
  // withCredentials: true, // if you’re using auth cookies
});
