<template>
  <div class="post-container">
    <el-card class="post-card">
      <h2 class="form-title">Create your post</h2>
      <el-form
        ref="postFormRef"
        :model="postForm"
        :rules="rules"
        status-icon
        label-width="100px"
        class="post-form"
        @submit.prevent="submitForm"
      >
        <el-form-item label="Content" prop="content">
          <el-input
            v-model="postForm.content"
            type="textarea"
            placeholder="Share your thoughts..."
            rows="8"
            class="content-input"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            @click="submitForm"
            class="submit-btn"
          >
            Post
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { reactive, ref } from 'vue';
import { postService } from '@/services/postService';

export default {
  setup() {
    const postFormRef = ref();

    const postForm = reactive({
      content: '',
    });

    const rules = reactive({
      content: [
        { required: true, message: 'Content is required', trigger: 'blur' },
      ],
    });

    const submitForm = () => {
      if (!postFormRef.value) return;
      postFormRef.value.validate(async (valid) => {
        if (valid) {
          await createPost();
        } else {
          console.log('Error creating post');
        }
      });
    };

    const createPost = async () => {
      try {
        const response = await postService.post_content({ 
          content: postForm.content },

        );
        console.log('Post created', response);
        alert('Post created successfully!');
        postForm.content = '';
      } catch (error) {
        alert('Error creating post');
        console.error('Error response:', error.response);
      }
    };

    return {
      postForm,
      rules,
      postFormRef,
      submitForm,
    };
  },
};
</script>

<style scoped>
.post-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  padding: 20px;
}

.post-card {
  width: 100%;
  max-width: 600px;
  margin-bottom: 20px;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.form-title {
  font-size: 24px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.content-input {
  width: 100%;
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  resize: none;
  transition: border-color 0.3s;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  background-color: #409eff;
  color: white;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.submit-btn:hover {
  background-color: #66b1ff;
}

.submit-btn:focus {
  outline: none;
}
</style>
