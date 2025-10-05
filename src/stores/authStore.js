import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    username: localStorage.getItem('username'),
    token: localStorage.getItem('token'),
    profilePicture: localStorage.getItem('profilePicture') || ''
  }),
  actions: {
    setUser(data) {
        this.username = data.name;
        this.profilePicture = data.profilePicture || '';
        localStorage.setItem('username', data.name);
        localStorage.setItem('profilePicture', data.profilePicture || '');
    },
    setToken(token) {
      this.token = token;
      localStorage.setItem('token', token);
    },
    logout() {
      this.username = '';
      this.token = '';
      this.profilePicture = '';
      localStorage.removeItem('username');
      localStorage.removeItem('token');
      localStorage.removeItem('profilePicture');
    }
  }
})

