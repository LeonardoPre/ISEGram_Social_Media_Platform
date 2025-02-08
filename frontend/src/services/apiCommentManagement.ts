import { Comment } from '../types/commentService';

const API_BASE_URL_POSTS = 'http://localhost:8082/comments';

export async function createCommentForPost(
  createdComment: Comment,
  postId: number
): Promise<Comment> {
  try {
    const response = await fetch(`${API_BASE_URL_POSTS}/post/${postId}`, {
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
