import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  Text, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableWithoutFeedback, 
  Keyboard,
  StatusBar
} from 'react-native';
import { getMovies, saveMovies } from '../../utils/storage';

export default function AddScreen() {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');

  const addMovie = async () => {
    if (!title.trim() || !image.trim()) {
      Alert.alert('Missing Info', 'กรุณาระบุชื่อหนังและลิงก์โปสเตอร์');
      return;
    }

    try {
      const existingMovies = await getMovies();
      const movies = Array.isArray(existingMovies) ? existingMovies : [];
      const newMovie = { id: Date.now().toString(), title, image };

      await saveMovies([...movies, newMovie]);
      
      setTitle('');
      setImage('');
      Keyboard.dismiss();
      Alert.alert('Success!', 'เพิ่มหนังใหม่เข้าคลังเรียบร้อย');
    } catch (e) {
      Alert.alert('Error', 'ไม่สามารถบันทึกได้');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          
          <View style={styles.headerContainer}>
            <Text style={styles.titleText}>ADD NEW MOVIE</Text>
            <View style={styles.accentLine} />
          </View>

          <View style={styles.card}>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>MOVIE TITLE</Text>
              <TextInput
                placeholder="ชื่อภาพยนตร์"
                placeholderTextColor="#666"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>POSTER URL</Text>
              <TextInput
                placeholder="https://image-link.com/..."
                placeholderTextColor="#666"
                value={image}
                onChangeText={setImage}
                style={styles.input}
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity 
              style={styles.saveButton} 
              onPress={addMovie}
              activeOpacity={0.7}
            >
              <Text style={styles.saveButtonText}>SAVE TO COLLECTION</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.footerText}>CINEMA ARCHIVE v1.0</Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // ดำสนิทตามหน้า List
  },
  inner: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: 'center',
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: 'flex-start',
  },
  titleText: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  accentLine: {
    width: 60,
    height: 4,
    backgroundColor: '#C4C4C4', // สีเขียว Emerald ให้เข้ากับรูป Avengers
    marginTop: 8,
    borderRadius: 2,
  },
  card: {
    backgroundColor: '#121212', // เทาเข้มเกือบดำเพื่อให้ดูมีมิติ
    padding: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#222',
  },
  inputWrapper: {
    marginBottom: 25,
  },
  inputLabel: {
    color: '#C4C4C4',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  input: {
    color: '#FFF',
    fontSize: 16,
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C4C4C4',
  },
  saveButton: {
    backgroundColor: '#C4C4C4',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#2ECC71',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  saveButtonText: {
    color: '#000', // ตัวอักษรดำบนพื้นเขียวจะอ่านง่ายและดูเท่
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  footerText: {
    color: '#444',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 40,
    letterSpacing: 2,
  },
});