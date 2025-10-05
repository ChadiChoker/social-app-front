import api from './api';

export const postService = {
    post_content(post) {
        return api.post('/posts/post', post);
    },

    all_posts() {
        return api.get('/posts/posts');
    },

    my_posts() {
        return api.get('/posts/my-posts');
    },

    delete_post(postId) {
        return api.delete(`/posts/post/${postId}`);
    },

    add_comment(postId, commentContent) {
        return api.post(`/posts/comments/${postId}`, { content: commentContent });
    },

    get_comments() {
        return api.get(`/posts/comments`);
    },
    
    like_post(postId) {
        return api.post(`/posts/like/${postId}`);
    },

    get_likes() {
        return api.get(`/posts/likes`);
    },
    
    add_reply(commentId, replyContent) {
        return api.post(`/posts/reply/${commentId}`, {content: replyContent});
    }

}