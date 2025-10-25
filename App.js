import React, { useState } from 'react';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import UserForm from './UserForm';
import { View, Button, ScrollView, Text } from 'react-native';

// 🔍 Debug component to inspect the data
function DebugDatabase() {
  const db = useSQLiteContext();
  const [users, setUsers] = useState([]);

  const showData = async () => {
    const result = await db.getAllAsync('SELECT * FROM users');
    console.log('Users in database:', result);
    setUsers(result);
  };

  return (
    <ScrollView style={{ marginTop: 20, padding: 10 }}>
      <Button title="Show Saved Users" onPress={showData} />
      {users.map((u, i) => (
        <View key={i} style={{ marginTop: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
          <Text>{`${u.firstName} ${u.lastName}`}</Text>
          <Text>{u.email}</Text>
          <Text>{u.phone}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export default function App() {
  return (
    <SQLiteProvider
      databaseName="userDatabase.db"
      onInit={async (db) => {
        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT,
            lastName TEXT,
            email TEXT,
            phone TEXT
          );
        `);
      }}
      options={{ useNewConnection: false }}
    >
      <View style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
        <UserForm />
        <DebugDatabase />
      </View>
    </SQLiteProvider>
  );
}