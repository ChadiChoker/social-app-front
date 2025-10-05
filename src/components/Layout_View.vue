<template>
  <el-container class="layout-container" style="min-height: 100vh">
    <el-aside width="200px">
      <el-scrollbar>
        <el-menu :default-openeds="['1']">
          <el-sub-menu index="1">
            <template #title>
              <el-icon><Plus /></el-icon>Menu
            </template>   
              <el-menu-item index="1-1" @click="$router.push('/welcome')">Home</el-menu-item>
              <el-menu-item index="1-2" @click="$router.push('/post-content')">Post Content</el-menu-item>
              <el-menu-item index="1-3" @click="$router.push('/posts')">Posts</el-menu-item>
              <el-menu-item index="1-4" @click="$router.push('/my-posts')">My Posts</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <el-container>
      <el-header>
<div class="toolbar">
  <el-dropdown>
    <el-icon style="margin-right: 8px; margin-top: 1px">
      <Setting />
    </el-icon>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="$router.push('/edit-profile')">Profile</el-dropdown-item>
        <el-dropdown-item @click="logout">Logout</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <span>{{ username }}</span>
</div>
</el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script lang="ts" setup>
import { Plus, Setting } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const username = authStore.username 

function logout() {
authStore.logout()  
router.push('/login') 
}
</script>


<style scoped>
.layout-container .el-header {
position: relative;
background-color: #ffffff; 
color: var(--el-text-color-primary);
}

.layout-container .el-aside {
display: flex;
flex-direction: column;
height: 100%;
}

.layout-container .el-scrollbar {
height: 100%;
}

.layout-container .el-menu {
  border-right: none;
}
.layout-container .el-main {
  padding: 0;
}
.layout-container .toolbar {
display: inline-flex;
align-items: center;
justify-content: flex-end;
width: 100%;
padding-right: 20px;
}
</style>
