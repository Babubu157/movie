import { MovieDetail } from "@/app/_components/MovieDetail";
import axios from "axios";

interface PageProps {
  params: {
    id: string;
  };
}

type PropsDataType = {
  detail: MovieDetailType;
  cast: CastType[];
  crew: CrewType[];
  similar: MovieDetailType;
  trailerKey: string;
};

type Genre = {
  id: number;
  name: string;
};

export type MovieDetailType = {
  original_title: string;
  backdrop_path: string;
  release_date: string;
  adult: boolean;
  genres: Genre[];
  overview: string;
  runtime: number;
  poster_path: string;
  vote_average: number;
  vote_count: number;
};
type CType = { name: string; job: string; department: string };

export type CrewType = {
  crew: CType;
};

export type CastType = {
  name: string;
};

export type SearchType = {
  searchValue: string;
  page: string;
};

const fetchMovieData = async (id: string) => {
  const headers = {
    "Content-Type": "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjdkOGJlYmQwZjRmZjM0NWY2NTA1Yzk5ZTlkMDI4OSIsIm5iZiI6MTc0MjE3NTA4OS4zODksInN1YiI6IjY3ZDc3YjcxODVkMTM5MjFiNTAxNDE1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KxFMnZppBdHUSz_zB4p9A_gRD16I_R6OX1oiEe0LbE8",
  };

  const [detailRes, crewRes, similarRes, trailerRes] = await Promise.all([
    axios.get(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, {
      headers,
    }),
    axios.get(
      `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
      {
        headers,
      }
    ),
    axios.get(
      `https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`,
      {
        headers,
      }
    ),
    axios.get(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      {
        headers,
      }
    ),
  ]);

  // const {
  //   original_title,
  //   release_date,
  //   adult,
  //   runtime,
  //   vote_average,
  //   vote_count,
  // } = detailRes.data || {};

  // const selectedResultMovieDetail: MovieDetailType = {
  //   original_title,
  //   release_date,
  //   adult,
  //   runtime,
  //   vote_average,
  //   vote_count,
  // };
  const detail = detailRes.data || [];
  const cast = crewRes.data?.cast || [];
  const crew = crewRes.data?.crew || [];
  const similar = similarRes.data?.results || [];
  const trailers = trailerRes.data?.results || [];
  const youtubeTrailer = trailers.find(
    (video: any) => video.site === "YouTube"
  );
  // const search = searchRes?.data || [];
  // console.log(searchRes.data);

  // console.log(crew.map((el) => el.name === "Erin Cressida Wilson"));
  // console.log(crew);
  // return { movie: selectedResultMovieDetail, cast, crew, similar };
  return { detail, cast, crew, similar, trailerKey: youtubeTrailer?.key };
};

const DetailPage = async ({ params }: PageProps) => {
  const { id } = params;

  const { detail, cast, crew, similar, trailerKey }: PropsDataType =
    await fetchMovieData(id);

  return (
    <MovieDetail
      id={id.toString()}
      movie={detail}
      cast={cast}
      crew={crew}
      similar={similar}
      trailerKey={trailerKey}
    />
  );
};

export default DetailPage;

// const DetailPage = async ({ params }: PageProps) => {
//   const { id } = params;
//   const resultSelectedMovieDetail = await axios.get(
//     `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization:
//           "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjdkOGJlYmQwZjRmZjM0NWY2NTA1Yzk5ZTlkMDI4OSIsIm5iZiI6MTc0MjE3NTA4OS4zODksInN1YiI6IjY3ZDc3YjcxODVkMTM5MjFiNTAxNDE1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KxFMnZppBdHUSz_zB4p9A_gRD16I_R6OX1oiEe0LbE8",
//       },
//     }
//   );

//   const {
//     original_title,
//     release_date,
//     adult,
//     runtime,
//     vote_average,
//     vote_count,
//   } = resultSelectedMovieDetail.data;

//   const selectedResultMovieDetail: MovieDetailType = {
//     original_title,
//     release_date,
//     adult,
//     runtime,
//     vote_average,
//     vote_count,
//   };

//   const resultMovieCrewDetail = await axios.get(
//     `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization:
//           "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjdkOGJlYmQwZjRmZjM0NWY2NTA1Yzk5ZTlkMDI4OSIsIm5iZiI6MTc0MjE3NTA4OS4zODksInN1YiI6IjY3ZDc3YjcxODVkMTM5MjFiNTAxNDE1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KxFMnZppBdHUSz_zB4p9A_gRD16I_R6OX1oiEe0LbE8",
//       },
//     }
//   );

//   const { cast, crew } = resultMovieCrewDetail.data;

//   const resultSimilarMovies = await axios.get(
//     `https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization:
//           "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjdkOGJlYmQwZjRmZjM0NWY2NTA1Yzk5ZTlkMDI4OSIsIm5iZiI6MTc0MjE3NTA4OS4zODksInN1YiI6IjY3ZDc3YjcxODVkMTM5MjFiNTAxNDE1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KxFMnZppBdHUSz_zB4p9A_gRD16I_R6OX1oiEe0LbE8",
//       },
//     }
//   );

//   //console.log(resultSelectedMovieDetail.data);
//   // console.log(resultMovieCrewDetail.data);
//   // console.log(resultSimilarMovies.data);

//   return (
//     <MovieDetail
//       id={id}
//       movie={selectedResultMovieDetail}
//       cast={cast}
//       crew={crew}
//     />
//   );
// };

// export default DetailPage;
