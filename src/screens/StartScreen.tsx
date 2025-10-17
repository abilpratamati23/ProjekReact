import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const StartScreen = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../assets/HomeScreen.jpeg')}
      style={[styles.background, { width: '100%', height: '100%' }]}
      resizeMode="cover"
    >
      <View style={styles.topBar}>
        <Text style={styles.icon}>☰</Text>
        <Text style={styles.icon}>⚙️</Text>
      </View>

      <View style={styles.overlay}>
        <Text style={styles.title}>Your Next Adventure{'\n'}Starts Here</Text>
        <Text style={styles.subtitle}>
          Life’s too short to stay in one place. Find your next favorite city, beach, or mountain and let's get moving!
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Main')} 
        >
          <Text style={styles.buttonText}>Start Exploring</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: 'flex-end' },
  topBar: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  icon: { fontSize: 24, color: '#fff' },
  overlay: { padding: 20, backgroundColor: 'rgba(0,0,0,0.3)' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#ddd', marginBottom: 20, lineHeight: 22 },
  button: {
    backgroundColor: '#00C2A8',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignSelf: 'flex-start',
    marginLeft: 10,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default StartScreen;
