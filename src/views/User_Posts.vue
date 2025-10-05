<template>
  <div class="my-posts-view-container">
    <el-card class="my-posts-card">
      <h2 class="title">My Posts</h2>
      <el-table
        v-loading="loading"
        :data="posts"
        style="width: 100%"
        class="my-posts-table"
      >
        <el-table-column prop="content" label="Content" :show-overflow-tooltip="true" />
        <el-table-column prop="createdAt" label="Posted At" />
        <el-table-column label="Actions">
          <template #default="{ row }">
            <el-button @click="deletePost(row.id)" type="danger" size="small">Delete</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-alert v-if="errorMessage" :title="errorMessage" type="error" />
    </el-card>
  </div>
</template>

<script>
import { ElTable, ElTableColumn, ElCard, ElButton, ElAlert } from 'element-plus';
import { ref, onMounted } from 'vue';
import { postService } from '@/services/postService';

export default {
  components: {
    ElTable,
    ElTableColumn,
    ElCard,
    ElButton,
    ElAlert,
  },
  setup() {
    const posts = ref([]);
    const loading = ref(true);
    const errorMessage = ref('');

    const getMyPosts = async () => {
      try {
        const response = await postService.my_posts();
        posts.value = response.data;
      } catch (error) {
        console.error('Error fetching my posts', error);
        errorMessage.value = 'Error fetching posts';
      } finally {
        loading.value = false;
      }
    };

    const deletePost = async (postId) => {
      try {
        await postService.delete_post(postId);
        posts.value = posts.value.filter(post => post.id !== postId);
      } catch (error) {
        console.error('Error deleting post', error);
        errorMessage.value = 'Error deleting post';
      }
    };

    onMounted(() => {
      getMyPosts();
    });

    return {
      posts,
      loading,
      errorMessage,
      deletePost,
    };
  },
};
</script>

<style scoped>
.my-posts-view-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  padding: 20px;
}

.my-posts-card {
  width: 100%;
  max-width: 900px;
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

.my-posts-table .el-table__body {
  font-size: 16px;
}
</style>
