import React, { useState } from 'react';

function PostForm({ showForm, setShowForm, onAddPost, loading }) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [errors, setErrors] = useState({});

  function handleSubmit() {
    const newErrors = {};
    
    if (!imageUrl.trim()) {
      newErrors.imageUrl = 'Need ng image URL ngani';
    }
    if (!caption.trim()) {
      newErrors.caption = 'Aray koo';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      onAddPost({
        image: imageUrl,
        text: caption
      });
      setImageUrl('');
      setCaption('');
      setErrors({});
    }
  }

  if (!showForm) return null;

  return (
    <div className="bg-white border rounded-lg p-4 mb-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">New Post</h3>
        <button 
          onClick={() => setShowForm(false)}
          className="text-gray-500 hover:text-gray-700 text-lg">X</button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Paste mo dito" className={'w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ' + 
              (errors.imageUrl ? 'border-red-300' : 'border-gray-300')}/>
          {errors.imageUrl && (
            <p className="text-red-500 text-xs mt-1">{errors.imageUrl}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Caption</label>
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Yawaaaa" rows={3}
            className={'w-full px-3 py-2 border rounded focus:outline-none focus:border-blue-500 ' + 
              (errors.caption ? 'border-red-300' : 'border-gray-300')}/>
          {errors.caption && (
            <p className="text-red-500 text-xs mt-1">{errors.caption}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button onClick={handleSubmit} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">{loading ? 'Posting' : 'Post'}</button>
          <button
            onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default PostForm
