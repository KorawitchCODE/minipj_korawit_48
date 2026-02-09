import { View, FlatList, StyleSheet, Text, StatusBar, SafeAreaView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import MovieCard from '../../components/MovieCard';
import { getMovies, Movie } from '../../utils/storage';

export default function HomeScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useFocusEffect(
    useCallback(() => {
      getMovies().then(setMovies);
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* ส่วนหัวของหน้า */}
      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.brandText}>PREMIUM</Text>
          <Text style={styles.headerTitle}>MOVIE LIST</Text>
        </View>
        <View style={styles.accentLine} />
      </View>

      {/* รายการภาพยนตร์ */}
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <MovieCard title={item.title} image={item.image} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>ไม่มีภาพยนตร์ในคลัง</Text>
            <Text style={styles.emptySubText}>ลองเพิ่มหนังใหม่จากหน้า Add Show ดูสิ!</Text>
          </View>
        }
      />

      <View style={styles.footer}>
         <Text style={styles.footerText}>CINEMA ARCHIVE v1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // ดำสนิทแบบห้องมืด
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  brandText: {
    color: '#C4C4C4',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 4,
    marginBottom: -2,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  accentLine: {
    width: 50,
    height: 4,
    backgroundColor: '#C4C4C4',
    borderRadius: 2,
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  cardWrapper: {
    marginBottom: 20, // เพิ่มระยะห่างระหว่างการ์ด
    // หาก MovieCard ของคุณยังไม่มีเงา สามารถเพิ่ม Shadow ตรงนี้ได้
  },
  emptyState: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  emptySubText: {
    color: '#666',
    fontSize: 14,
    marginTop: 8,
  },
  footer: {
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#111',
  },
  footerText: {
    color: '#222',
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 2,
  },
});
