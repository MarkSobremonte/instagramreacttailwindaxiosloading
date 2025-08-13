import React, { useState } from 'react';

function Comments({ comments, postId, onAddComment, commentInputs, updateComment }) {
  const currentComment = commentInputs[postId] || '';

  const commentUsers = ["Mark", "Charles", "Paul", "Alex", "Matthew"];

  function handleSubmit() {
    if (currentComment.trim()) {
      onAddComment(postId);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  if (!comments) {
    comments = [];
  }

  return (
    <div className="mt-3">
      <div className="text-sm text-gray-600 mb-2">
        {comments.length} comments
      </div>
      
      {comments.length > 0 ? (
        <div className="space-y-2 mb-3 max-h-32 overflow-y-auto">
          {comments.map(function(comment, index) {
            const randomUser = commentUsers[index % commentUsers.length];
            return (
              <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                <span className="font-medium">{randomUser}</span> {comment}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-gray-500 text-sm mb-3">No comments yet</p>
      )}

      <div className="flex gap-2">
        <input type="text" value={currentComment} onChange={(e) => updateComment(postId, e.target.value)} onKeyDown={handleKeyDown} placeholder="Add a comment" className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"/>
        <button onClick={handleSubmit} className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50" disabled={!currentComment.trim()}>Post</button>
      </div>
    </div>
  );
}

export default Comments
