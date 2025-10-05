<template>
  <div class="glass-background">
    <div class="form-container">
      <div class="glass-card">
        <div class="form-header">
          <h2 class="form-title">Register</h2>
          <p class="form-subtitle">Create an account to get started</p>
        </div>
        <el-form
          ref="ruleFormRef"
          :model="ruleForm"
          :rules="rules"
          label-width="120px"
          status-icon
          class="register-form"
          @submit.prevent="submitForm"
        >
          <el-form-item label="Name" prop="name">
            <el-input v-model="ruleForm.name" type="text" autocomplete="off" placeholder="Enter your name" class="form-input" />
          </el-form-item>
          <el-form-item label="Email" prop="email">
            <el-input v-model="ruleForm.email" type="email" autocomplete="off" placeholder="Enter your email" class="form-input" />
          </el-form-item>
          <el-form-item label="Password" prop="password">
            <el-input v-model="ruleForm.password" type="password" autocomplete="off" placeholder="Enter your password" class="form-input" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="submit-btn" @click="submitForm">Register</el-button>
          </el-form-item>
          <el-form-item v-if="errorMessage">
            <p class="error">{{ errorMessage }}</p>
          </el-form-item>
        </el-form>
        <p class="form-footer">
          Already have an account?
          <el-link @click="goToLogin" class="login-link">Login</el-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { authService } from '@/services/authService';
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'


export default {
  setup() {
    const ruleFormRef = ref()
    const router = useRouter()
    const errorMessage = ref('') 

    const ruleForm = reactive({
      name: '',
      email: '',
      password: '',
    })

    const rules = reactive({
      name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
      email: [
        { required: true, message: 'Email is required', trigger: 'blur' },
        { type: 'email', message: 'Please enter a valid email', trigger: 'blur' },
      ],
      password: [{ required: true, message: 'Password is required', trigger: 'blur' }],
    })

    const submitForm = () => {
      if (!ruleFormRef.value) return
      ruleFormRef.value.validate((valid) => {
        if (valid) {
          registerUser()
        } else {
          console.log('error submit!')
        }
      })
    }

    const registerUser = async () => {
      try {
        const response = await authService.register( {
          name: ruleForm.name,
          email: ruleForm.email,
          password: ruleForm.password,
        })
        console.log('Registration successful', response)
        alert('Registration successful')
        router.push('/login')
      } catch (error) {
        if (error.response) {
          console.error('Registration failed', error.response.data)
          errorMessage.value = ' Registration failed, email already taken'
        } else {
          console.error('Registration failed', error)
          errorMessage.value = 'Registrarion failed'
        }
      }
    }

    const goToLogin = () => {
      router.push('/login')
    }

    return {
      ruleForm,
      rules,
      ruleFormRef,
      submitForm,
      goToLogin,
      errorMessage,
    }
  }
}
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

.login-link {
  color: #4a90e2;
  transition: color 0.3s ease;
}

.login-link:hover {
  color: #357abd;
}

.error {
  color: #d9534f; 
  font-size: 0.875rem;
  align-items: center;
  text-align: center;
}
</style>
