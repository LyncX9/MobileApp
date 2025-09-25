import React, {useEffect, useRef} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  StatusBar,
  Alert,
} from 'react-native';

function App(): React.JSX.Element {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1, 
      duration: 1500, 
      useNativeDriver: true, 
    }).start(); 
  }, [fadeAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <View style={styles.header}>
          <Text style={styles.logo}>Reville</Text>
          <Text style={styles.tagline}>World Unlocked</Text>
        </View>

        <View style={styles.heroSection}>
          <Text style={styles.mainTitle}>Hello World</Text>
          <Text style={styles.subTitle}>Explore The New World.</Text>
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => Alert.alert('Welcome!')}>
          <Text style={styles.startButtonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A1A', 
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around', 
    padding: 20,
  },
  header: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E0BBE4', 
    letterSpacing: 5,
    textShadowColor: 'rgba(224, 64, 251, 0.6)', 
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 10,
  },
  tagline: {
    fontSize: 16,
    color: '#957DAD', 
    marginTop: 8,
    letterSpacing: 2,
  },
  heroSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(224, 64, 251, 0.5)', 
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 8,
  },
  subTitle: {
    fontSize: 18,
    color: '#D1C4E9', 
    textAlign: 'center',
    opacity: 0.8,
  },
  startButton: {
    backgroundColor: '#E040FB', 
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 50,
    shadowColor: '#E040FB',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 15,
    elevation: 10,
  },
  startButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default App;