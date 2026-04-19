import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { addUser, getUsers } from '../services/userService';
import axios from 'axios';

const UserListScreen = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.log('API Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (item: any) => {
    try {
      const res = await addUser({
        name: item.name,
        email: item.email,
        phone: item.phone,
      });

      console.log('Added:', res);
    } catch (error) {
      console.log('Error:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
    // axios
    //   .get('https://jsonplaceholder.typicode.com/users')
    //   .then(response => {
    //     setUsers(response.data); // Axios automatically parses JSON
    //     setLoading(false);
    //   })
    //   .catch(error => console.error(error));
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.text}>📧 {item.email}</Text>
      <Text style={styles.text}>📱 {item.phone}</Text>
      <Text style={styles.text}>🏢 {item.company?.name}</Text>

      <Text style={styles.address}>
        📍 {item.address?.city}, {item.address?.street}
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={() => handleAddUser(item)} // ✅ FIX
          style={styles.editBtn}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={users}
      keyExtractor={item => item.id.toString()}
      renderItem={renderItem}
    />
  );
};

export default UserListScreen;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    marginTop: 4,
    color: '#555',
  },
  address: {
    marginTop: 6,
    fontStyle: 'italic',
    color: '#777',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between',
  },
  editBtn: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 6,
  },
  deleteBtn: {
    backgroundColor: '#F44336',
    padding: 8,
    borderRadius: 6,
  },
  btnText: {
    color: '#fff',
  },
});
