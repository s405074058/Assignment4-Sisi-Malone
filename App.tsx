import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const apps = [
  {name: 'Calls', icon: '📞', message: 'Make calls from Here'},
  {name: 'Camera', icon: '📷', message: 'Welcome to the camera app'},
  {name: 'Messages', icon: '💬', message: 'Welcome to your Messages'},
  {name: 'Music', icon: '🎵', message: 'Welcome to the Music Selection Screen'},
  {name: 'Photos', icon: '🌸', message: 'Welcome to the Photos Screen'},
];

function App() {
  const [selectedApp, setSelectedApp] = useState<null | typeof apps[0]>(null);

  if (selectedApp) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => setSelectedApp(null)}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.center}>
          <Text style={styles.bigIcon}>{selectedApp.icon}</Text>
          <Text style={styles.title}>{selectedApp.name}</Text>
          <Text style={styles.message}>{selectedApp.message}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Grid App</Text>

      <View style={styles.grid}>
        {apps.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.card}
            onPress={() => setSelectedApp(item)}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.label}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f8',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 18,
  },
  card: {
    width: 130,
    height: 130,
    backgroundColor: 'white',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8,
    elevation: 4,
  },
  icon: {
    fontSize: 42,
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 30,
    padding: 12,
  },
  backText: {
    fontSize: 20,
    color: '#007AFF',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigIcon: {
    fontSize: 90,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  message: {
    fontSize: 20,
    textAlign: 'center',
  },
});

export default App;