import axios from "axios";

const BASE_URL = "https://api.imgflip.com/get_memes";

export const fetchMemes = async () => {
  const res = await axios.get(BASE_URL);
  return res.data.data.memes;
};
