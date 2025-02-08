import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import { Comment } from '../../types/commentService';
import { Post } from '../../types/postService';
import { createCommentForPost } from '../../services/apiCommentManagement';

// Initialize the state.

type commentState = Comment;

const initialState: commentState = {
  id: null,
  postEntity: null,
  profileId: null,
  body: '',
  createdAt: null,
  updatedAt: null,
};

// Create the slice.

const commentSlice = createSlice({
  name: 'comment',
  initialState,
  reducers: {
    loadComment(state, action) {
      state.id = action.payload.id;
      state.postEntity = action.payload.postEntity;
      state.profileId = action.payload.profileId;
      state.body = action.payload.body;
      state.createdAt = action.payload.createdAt;
      state.updatedAt = action.payload.updatedAt;
    },
  },
});

export function createNewComment(newComment: Comment, postId: number) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    if (!newComment.profileId) throw new Error('Profile ID not provided for the comment.');
    try {
      const commentData = await createCommentForPost(newComment, postId);

      const comment: Comment = commentData;

      dispatch({ type: 'comment/loadComment', payload: comment });
    } catch (error) {
      console.error('Failed to create comment:', error);
    }
  };
}

export default commentSlice.reducer;
