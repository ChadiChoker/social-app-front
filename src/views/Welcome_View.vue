<template>
  <div class="welcome-container">
    <div class="welcome-content">
      <div class="profile-section">
        <img :src="profilePicture" alt="Profile Picture" class="profile-picture" v-if="profilePicture" />
        <h1>Welcome, {{ userName }}</h1>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/authStore';

export default {
  setup() {
    const authStore = useAuthStore();
    const profilePicture = `${import.meta.env.VITE_API_URL}${authStore.profilePicture || ''}`;

    return {
      userName: authStore.username,
      profilePicture,
    };
  },
};
</script>

<style scoped>
.welcome-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  height: 80vh; 
  padding-top: 40px;
}

.welcome-content {
  text-align: center;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
  max-width: 500px;
  width: 100%;
}

.profile-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.profile-picture {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.welcome-content h1 {
  font-size: 2.5rem;
  font-weight: 600;
  color: #333;
}

@media (max-width: 768px) {
  .welcome-content h1 {
    font-size: 2rem;
  }

  .profile-picture {
    width: 60px;
    height: 60px;
  }
}
</style>

