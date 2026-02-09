import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'movies';

export type Movie = {
  id: string;
  title: string;
  image: string;
};

export async function getMovies(): Promise<Movie[]> {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export async function saveMovies(movies: Movie[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(movies));
}
