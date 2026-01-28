import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "e617d2dd893f4ddb9e6eca27b3ba9e22",
  },
});
