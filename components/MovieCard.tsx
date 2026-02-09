import { View, Text, Image, StyleSheet } from 'react-native';

export default function MovieCard({ title, image }: any) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1c1c1e',
    marginBottom: 12,
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    padding: 10,
    fontWeight: 'bold',
  },
});
