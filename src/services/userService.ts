import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import axios from 'axios';

export const addUser = async (userData: any) => {
  const res = await axios.post(
    'https://jsonplaceholder.typicode.com/users',
    userData,
  );
  return res.data;
};

export const deleteUser = (id: number) => {
  return axiosInstance.delete(`${ENDPOINTS.USERS}/${id}`);
};

export const updateUser = (id: number, data: any) => {
  return axiosInstance.put(`${ENDPOINTS.USERS}/${id}`, data);
};

export const getUsers = async () => {
  const response = await axios.get(
    'https://jsonplaceholder.typicode.com/users',
  );
  return response.data;
};

// put example
const updateData = async () => {
  try {
    const response = await axios.put('https://example.com', {
      name: 'New Item Name',
      description: 'Updated description',
    });
    console.log('Success:', response.data);
  } catch (error) {
    console.error('Error updating data:', error);
  }
};

// for customm data
axios({
  method: 'put',
  url: 'https://example.com',
  data: {
    name: 'New Item Name',
  },
  headers: {
    Authorization: 'Bearer YOUR_TOKEN',
  },
})
  .then(response => console.log(response.data))
  .catch(error => console.error(error));
