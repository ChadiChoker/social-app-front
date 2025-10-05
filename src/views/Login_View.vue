<template>
  <div class="glass-background">
    <div class="form-container">
      <div class="glass-card">
        <div class="form-header">
          <h2 class="form-title">Login</h2>
          
        </div>
        <el-form
          ref="loginFormRef"
          :model="loginForm"
          :rules="rules"
          label-width="120px"
          status-icon
          class="login-form"
          @submit.prevent="submitLogin"
        >
          <el-form-item label="Email" prop="email">
            <el-input
              v-model="loginForm.email"
              type="email"
              placeholder="Email"
              autocomplete="off"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label="Password" prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="Password"
              autocomplete="off"
              class="form-input"
            />
          </el-form-item>
          
          <el-form-item v-if="errorMessage">
            <p class="error">{{ errorMessage }}</p>
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              class="submit-btn"
              @click="submitLogin"
            >
              Login
            </el-button>
          </el-form-item>
        </el-form>
        <p class="form-footer">
          Don't have an account?
          <el-link @click="goToRegister" class="register-link">Sign Up</el-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services/authService';

export default {
  setup() {
    const loginFormRef = ref();
    const router = useRouter();
    const authStore = useAuthStore();
    const errorMessage = ref('');

    const loginForm = reactive({
      email: '',
      password: '',
    });

    const rules = reactive({
      email: [
        { required: true, message: 'Email is required', trigger: 'blur' },
        { type: 'email', message: 'Please enter a valid email', trigger: 'blur' },
      ],
      password: [{ required: true, message: 'Password is required', trigger: 'blur' }],
    });

    const submitLogin = () => {
      if (!loginFormRef.value) return;
      loginFormRef.value.validate((valid) => {
        if (valid) {
          loginUser();
        } else {
          console.log('error submit');
        }
      });
    };

    const loginUser = async () => {
      try {
        const response = await authService.login({
          email: loginForm.email,
          password: loginForm.password,
       }) 

        authStore.setUser(response.data.user);
        const token = response.data.token;
        localStorage.setItem('token', token);
        router.push('/welcome');
      } catch (error) {
        if (error.response) {
          console.error(error.response.data)
          errorMessage.value = 'Invalid email or password';
        } else {
          console.error('Login failed', error)
          errorMessage.value = 'Invalid email or password';
        }
      }
    };

    const goToRegister = () => {
      router.push('/register');
    };

    return {
      loginForm,
      rules,
      loginFormRef,
      submitLogin,
      goToRegister,
      errorMessage
    };
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');

body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background: #f0f0f0;
}

.glass-background {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
}

.glass-card {
  padding: 40px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  text-align: center;
  width: 400px;
}

.form-header {
  margin-bottom: 30px;
}

.form-title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.form-subtitle {
  font-size: 14px;
  color: #666;
}

.el-form-item {
  margin-bottom: 20px;
}

.form-input {
  background: rgba(255, 255, 255, 0.7);
  border: none;
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  color: #333;
}

.form-input::placeholder {
  color: rgba(150, 150, 150, 0.6);
}

.submit-btn {
  width: 100%;
  padding: 12px;
  font-size: 18px;
  border-radius: 8px;
  background-color: #4a90e2;
  color: #fff;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.submit-btn:hover {
  background-color: #357abd;
  transform: translateY(-3px);
}

.form-footer {
  margin-top: 20px;
  font-size: 14px;
  color: #999;
}

.register-link {
  color: #4a90e2;
  transition: color 0.3s ease;
}

.register-link:hover {
  color: #357abd;
}

.error {
  color: #d9534f; 
  font-size: 0.875rem;
  align-items: center;
  text-align: center;
}
</style>
