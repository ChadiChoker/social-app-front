<template>
  <div class="posts-view-container">
    <el-card class="posts-card" v-for="post in posts" :key="post.id" shadow="hover">
      <div class="post-header">
        <h3 class="title">{{ post.name }}</h3>
      </div>
      <p class="content">{{ post.content }}</p>
      <p class="posted-at">{{ formatDate(post.createdAt) }}</p>

      <div class="like-section">
        <el-button
          :type="post.liked ? 'danger' : 'primary'"
          @click="likePost(post.id)"
          class="like-button"
        >
          {{ post.liked ? 'Unlike' : 'Like' }}
        </el-button>
        <span class="like-count">{{ post.likeCount }} like</span>
      </div>

      <div class="comment-section">
        <el-input
          type="textarea"
          placeholder="Add a comment..."
          v-model="comment[post.id]"
          class="comment-input"
          :rows="1"
        />
        <el-button type="primary" @click="submitComment(post.id)" class="comment-button">Comment</el-button>
      </div>

      <el-card v-if="post.Comments" class="comments-card" shadow="hover">
        <h3>Comments:</h3>
        <div v-for="comment in visibleComments(post.id)" :key="comment.id" class="comment-item">
          <p class="comment-content">
            <strong>{{ comment.User.name }}:</strong> {{ comment.content }}
          </p>
          <p class="comment-date">{{ formatDate(comment.createdAt) }}</p>

          <el-button type="text" class="reply-button" @click="toggleReply(comment.id)">
            {{ replyVisible[comment.id] ? 'Hide Reply' : 'Reply' }}
          </el-button>

          <div v-if="replyVisible[comment.id]" class="reply-form">
            <el-input
              type="textarea"
              placeholder="Reply to this comment"
              v-model="reply[comment.id]"
              class="comment-input"
              :rows="1"
            />
            <el-button type="primary" @click="submitReply(comment.id)" class="comment-button">Submit</el-button>
          </div>

          <div v-if="comment.Replies && comment.Replies.length > 0">
            <el-button
              type="text"
              @click="toggleReplies(comment.id)"
              class="reply-toggle-button"
            >
              {{ showReplies[comment.id] ? 'Hide Replies' : 'Show Replies' }}
            </el-button>
          </div>

          <el-card
            v-if="showReplies[comment.id] && comment.Replies && comment.Replies.length"
            class="replies-card"
            shadow="hover"
          >
            <div v-for="reply in comment.Replies" :key="reply.id" class="reply-item">
              <p class="reply-content">
                <strong>{{ reply.User.name }}:</strong> {{ reply.content }}
              </p>
              <p class="reply-date">{{ formatDate(reply.createdAt) }}</p>
            </div>
          </el-card>
        </div>

        <el-button v-if="hasMoreComments(post.id)" type="text" @click="toggleComments(post.id)">
          {{ commentsVisible[post.id] ? 'Show Less Comments' : 'Show More Comments' }}
        </el-button>
      </el-card>
    </el-card>
  </div>
</template>

<script>
import { ElCard, ElButton, ElInput } from 'element-plus';
import { ref, onMounted } from 'vue';
import { postService } from '@/services/postService';

export default {
  components: {
    ElCard,
    ElButton,
    ElInput,
  },
  setup() {
    const posts = ref([]);
    const comment = ref({});
    const reply = ref({});
    const replyVisible = ref({});
    const commentsVisible = ref({});
    const showReplies = ref({});
    
    

    const getPosts = async () => {
      try {
        const response = await postService.all_posts();
        posts.value = response.data;

        posts.value.forEach(post => {
          post.liked = post.Likes.some(like => like.User.name === "currentUserName");
        });
      } catch (error) {
        console.error('Error fetching posts', error);
      }
    };

    const formatDate = (dateString) => {
      const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const submitComment = async (postId) => {
      const content = comment.value[postId];
      if (!content) {
        alert('Comment cannot be empty.');
        return;
      }

      try {
        const response = await postService.add_comment(postId, content);
        comment.value[postId] = '';
        const updatedPost = posts.value.find(post => post.id === postId);
        updatedPost.Comments.push(response.data);
      } catch (error) {
        console.error('Error adding comment:', error);
      }
    };

    const toggleReply = (commentId) => {
      replyVisible.value[commentId] = !replyVisible.value[commentId];
    };

    const toggleComments = (postId) => {
      commentsVisible.value[postId] = !commentsVisible.value[postId];
    };

    const toggleReplies = (commentId) => {
      showReplies.value[commentId] = !showReplies.value[commentId];
    };

    const submitReply = async (commentId) => {
      const content = reply.value[commentId];
      if (!content) {
        alert('Reply cannot be empty');
        return;
      }

      try {
        const response = await postService.add_reply(commentId, content);
        reply.value[commentId] = '';
        replyVisible.value[commentId] = false;
        const postContainingComment = posts.value.find(post =>
          post.Comments.some(comment => comment.id === commentId)
        );
        const updatedComment = postContainingComment.Comments.find(comment => comment.id === commentId);
        updatedComment.Replies.push(response.data);
      } catch (error) {
        console.error('Error adding reply:', error);
      }
    };

    const likePost = async (postId) => {
      try {
        await postService.like_post(postId);
        const post = posts.value.find(p => p.id === postId);
        post.liked = !post.liked;
      } catch (error) {
        console.error('Error liking the post', error);
      }
    };

    const visibleComments = (postId) => {
      const post = posts.value.find(post => post.id === postId);
      const limit = commentsVisible.value[postId] ? post.Comments.length : 3;
      return post.Comments.slice(0, limit);
    };

    const hasMoreComments = (postId) => {
      const post = posts.value.find(post => post.id === postId);
      return post.Comments.length > 3;
    };

    onMounted(() => {
      getPosts();
    });

    return {
      posts,
      comment,
      reply,
      replyVisible,
      commentsVisible,
      showReplies,
      submitComment,
      toggleReply,
      toggleComments,
      toggleReplies,
      submitReply,
      formatDate,
      likePost,
      visibleComments,
      hasMoreComments,
    };
  },
};
</script>

<style scoped>
.posts-view-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.posts-card {
  width: 100%;
  max-width: 600px;
  margin-bottom: 20px;
  padding: 15px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.comments-card {
  margin-top: 15px;
  padding: 10px;
}

.comment-item {
  margin-bottom: 15px;
}

.reply-button {
  margin-top: 5px;
  cursor: pointer;
  color: #409eff;
  font-size: 14px;
}

.reply-form {
  margin-top: 10px;
}

.replies-card {
  margin-top: 10px;
  margin-left: 20px;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.reply-item {
  margin-bottom: 10px;
}

.reply-content,
.comment-content {
  font-size: 14px;
  color: #333;
}

.reply-date,.posted-at,
.comment-date {
  font-size: 12px;
  color: #999;
}

.button-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.like-button {
  margin-bottom: 10px;
}

.comment-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 15px;
}

.like-section {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
}

.like-count {
  font-size: 14px;
  color: #888;
}

.comment-input {
  margin-bottom: 10px;
}

.comment-button {
  align-self: flex-end;
}
</style>
