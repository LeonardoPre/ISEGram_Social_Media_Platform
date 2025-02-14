import { Post, Comment } from '../types/postService';

const API_BASE_URL_POSTS = 'http://localhost:8082/posts';
const API_BASE_URL_COMMENTS = 'http://localhost:8082/comments';

// Posts

export async function getAllPosts(): Promise<Post[]> {
  try {
    const response = await fetch(API_BASE_URL_POSTS);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Post[] = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function getPostById(postId: number): Promise<Post> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}/${postId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Post = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function getPostsByProfileId(profileId: number): Promise<Post[]> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}/user/${profileId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Post[] = await response.json();

    console.log('posts: ', data);

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function createPost(createdPost: Post): Promise<Post> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(createdPost),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Post = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the POST request:', error);
    throw error;
  }
}

export async function updatePostById(updatedPost: Post, postId: number): Promise<Post> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}/${postId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedPost),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Post = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the PUT request:', error);
    throw error;
  }
}

export async function deletePostById(postId: number): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}/${postId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error during the DELETE request:', error);
    throw error;
  }
}

// Comments

export async function createCommentForPost(
  createdComment: Comment,
  postId: number
): Promise<Comment> {
  try {
    const response = await fetch(`${API_BASE_URL_COMMENTS}/post/${postId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(createdComment),
    });
    console.log(JSON.stringify(createdComment));
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Comment = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the POST request:', error);
    throw error;
  }
}
