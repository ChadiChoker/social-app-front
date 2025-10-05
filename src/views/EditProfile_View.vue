<template>
  <div class="edit-profile-container">
    <el-card class="edit-profile-card">
      <h2 class="title">Edit Profile</h2>
      <el-form
        :model="form"
        :ref="editProfileFormRef"
        @submit.prevent="onSubmit"
        style="max-width: 600px;"
      >
        <el-form-item label="Name" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="Email" prop="email">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input type="password" v-model="form.password" />
        </el-form-item>
        <el-form-item label="Profile Picture">
          <el-upload
            class="upload-demo"
            action=""
            :auto-upload="false"
            :on-change="onFileChange"
            :file-list="fileList"
            list-type="picture"
          >
            <template v-slot:trigger>
              <el-button type="primary">Choose Photo</el-button>
            </template>
            <template v-slot:tip>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit" class="save-button">Save</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { ElForm, ElFormItem, ElInput, ElButton, ElCard, ElUpload } from 'element-plus';
import { useRouter } from 'vue-router';
import { authService } from '@/services/authService';

export default {
  name: 'EditProfileView',
  components: {
    ElForm,
    ElFormItem,
    ElInput,
    ElButton,
    ElCard,
    ElUpload,
  },
  setup() {
    const editProfileFormRef = ref(null);
    const router = useRouter();
    const form = ref({
      name: '',
      email: '',
      password: '',
      photo: null,
    });
    const fileList = ref([]);

    const onFileChange = (file) => {
      form.value.photo = file.raw;
    };

    const onSubmit = async () => {
      try {
        const formData = new FormData();
        formData.append('name', form.value.name);
        formData.append('email', form.value.email);
        formData.append('password', form.value.password || '');
        if (form.value.photo) {
          formData.append('profilePicture', form.value.photo);
        }

        await authService.edit_profile(formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        alert('Profile updated successfully!');
        router.push('/welcome');
      } catch (error) {
        alert('Failed to update profile. Please try again.');
      }
    };

    return {
      editProfileFormRef,
      form,
      fileList,
      onFileChange,
      onSubmit,
    };
  },
};
</script>

<style scoped>
.edit-profile-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  padding: 20px;
}

.edit-profile-card {
  width: 100%;
  max-width: 600px;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.title {
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
}

.save-button {
  width: 100%;
}
</style>
