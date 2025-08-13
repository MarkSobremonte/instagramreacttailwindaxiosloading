import React, { useState } from 'react';
import Comments from './Comments.jsx';

function Post({ post, onDeletePost, onLikePost, commentInputs, updateComment, onAddComment }) {
  const [imageError, setImageError] = useState(false);
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(true);
    onLikePost(post.id);
    setTimeout(function() { 
      setLiked(false); 
    }, 300);
  }

  function handleImageError() {
    setImageError(true);
  }

  return (
    <div className="bg-white border rounded-lg mb-4 overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-xs font-medium">{post.userInitials || "U"}</span>
          </div>
          <span className="font-medium">{post.username || "User"}</span>
        </div>
        <button onClick={() => onDeletePost(post.id)} className="text-gray-400 hover:text-red-500 p-1 text-sm"> X </button>
      </div>

      <div className="relative">
        {imageError ? (
          <div className="h-64 bg-gray-100 flex items-center justify-center">
            <p className="text-gray-500">Image failed to load</p>
          </div>
        ) : (
          <img src={post.image} alt="Post" className="w-full h-64 object-cover"  onError={handleImageError} />
        )}
      </div>

      <div className="p-4">
        <button onClick={handleLike} className="flex items-center gap-2 mb-3 text-gray-600 hover:text-red-500">
          <span className={'text-lg ' + (post.likes > 0 ? 'text-red-500' : 'text-gray-600') + ' ' +  (liked ? 'transform scale-125' : '') + ' transition-transform'} >
            {post.likes > 0 ? '❤️' : '🤍'}
          </span>
          <span className="text-sm">{post.likes} likes</span>
        </button>

        {post.text && (
          <div className="mb-3">
            <span className="font-medium">{post.username || "User"}</span>
            <span className="ml-2">{post.text}</span>
          </div>
        )}

        <Comments comments={post.comments} postId={post.id} onAddComment={onAddComment} commentInputs={commentInputs} updateComment={updateComment}/>
      </div>
    </div>
  );
}

export default Post
