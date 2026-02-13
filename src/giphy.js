import axios from "axios";

const API_ENDPOINT = "https://api.giphy.com/v1/gifs/search";
const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

if (!API_KEY) {
  throw new Error(
    "Missing VITE_GIPHY_API_KEY. Add it to your .env file and restart the dev server.",
  );
}

async function fetchGifs(query = "The Office", limit = 12) {
  try {
    const response = await axios.get(API_ENDPOINT, {
      params: {
        api_key: API_KEY,
        q: query,
        limit,
        offset: 0,
      },
    });

    const gifs = response.data.data.map((item) => ({
      id: item.id,
      url: item.images.original.url,
    }));
    return gifs;
  } catch (error) {
    console.error("Failed to fetch GIFs:", error);
    throw error;
  }
}

export default fetchGifs;
