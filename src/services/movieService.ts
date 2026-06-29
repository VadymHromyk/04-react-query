import axios from "axios";
import type { Movie } from "../types/movie";
const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface MovieResponse {
  results: Movie[];
  total_pages: number;
}

const url =
  "https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US";

export async function fetchMovies(
  query: string,
  page: number,
): Promise<MovieResponse> {
  const options = {
    method: "GET",
    params: {
      query,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };

  const { data } = await axios.get<MovieResponse>(
    `${url}&page=${page}`,
    options,
  );

  return data;
}
