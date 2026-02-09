import { View, FlatList, TouchableOpacity, Text, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { useEffect, useState } from 'react';
import { getMovies, saveMovies, Movie } from '../../utils/storage';

export default function DeleteScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getMovies().then(setMovies);
  }, []);

  async function deleteMovie(id: string) {
    const newList = movies.filter(m => m.id !== id);
    setMovies(newList);
    await saveMovies(newList);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MANAGE ARCHIVE</Text>
        <View style={styles.accentLine} />
      </View>

      <FlatList
        data={movies}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.movieItem}>
            <View style={styles.textContainer}>
              <Text style={styles.movieTitle}>{item.title}</Text>
              <Text style={styles.movieId}>ID: {item.id.slice(-6)}</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => deleteMovie(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.deleteButtonText}>DELETE</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>ไม่พบรายการภาพยนตร์ในคลัง</Text>
        }
      />
      
      <Text style={styles.footerText}>CINEMA ARCHIVE v1.0</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -1,
  },
  accentLine: {
    width: 40,
    height: 4,
    backgroundColor: '#C4C4C4',
    marginTop: 8,
    borderRadius: 2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  movieItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#121212',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#222',
  },
  textContainer: {
    flex: 1,
    marginRight: 10,
  },
  movieTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  movieId: {
    color: '#666',
    fontSize: 11,
    letterSpacing: 1,
  },
  deleteButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FF4757', // สีแดง Soft สำหรับปุ่มลบ
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#FF4757',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  emptyText: {
    color: '#444',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
  footerText: {
    color: '#222',
    fontSize: 10,
    textAlign: 'center',
    paddingBottom: 20,
    letterSpacing: 2,
  },
});