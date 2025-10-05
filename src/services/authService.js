import api from './api';


export const authService = {
  register(userData) {
    return api.post('/users/register', userData);
  },

  login(credentials) {
    return api.post('/users/login', credentials);
  },

  edit_profile(data, config) {
    return api.put('/users/edit-profile', data, config)
  }

}