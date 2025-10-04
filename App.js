import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';

import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';
import MessengerApp from './MessengerApp';
import NewsFeed from './NewsFeed';


export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <CounterApp />
        <ColorChangerApp />
        <MessengerApp />
        <NewsFeed />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 20,
    gap: 40,
  },
});
