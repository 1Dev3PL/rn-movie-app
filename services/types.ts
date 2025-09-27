export type Movie = {
  id: number;
  name: string | null;
  description: string | null;
  alternativeName: string | null;
  poster?: {
    url: string;
    previewUrl: string;
  };
  rating: {
    imdb: number;
  };
  votes: {
    imdb: number;
  };
  year: number | null;
  genres: { name: string }[];
};
