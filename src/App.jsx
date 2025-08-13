import React, { useState, useEffect } from 'react';
import Header from './Header.jsx';
import PostForm from './PostForm.jsx';
import Post from './Post.jsx';


function App() {
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [posting, setPosting] = useState(false);

  useEffect(function() {
    loadPosts();
  }, []);

  function loadPosts() {
    setIsLoading(true);
    setError(null);
  
    setTimeout(function() {
      try {
        const initialPosts = [
          {
            id: 1,
            image: "https://cdn.wallpapersafari.com/23/51/iK1pNz.jpg",
            text: "morning",
            likes: 1,
            comments: ["wow wow", "Where"],
            username: "alex",
            userInitials: "U"
          },
          {
            id: 2,
            image: "https://www.adorama.com/alc/wp-content/uploads/2021/05/bird-wings-flying-feature.gif", 
            text: "wieeee",
            likes: 1,
            comments: ["sheesh", "sssssss"],
            username: "sarah",
            userInitials: "U"
          }
        ];
        
        setPosts(initialPosts);
        setIsLoading(false);
      } catch (err) {
        setError('wag na mag post');
        setIsLoading(false);
        console.log('erro ngani:', err);
      }
    }, 1200); 
  }

  function addPost(postData) {
    setPosting(true);
    setTimeout(function() {
      try {
        const usernames = ["Mark", "Charles", "Paul", "Quin", "Blacksyndrome"];
        const randomUser = usernames[Math.floor(Math.random() * usernames.length)];
        const parts = randomUser.split('_');
        const initials = parts[0].charAt(0).toUpperCase() + parts[1].charAt(0).toUpperCase();
        const newPost = {id: Date.now(), image: postData.image, text: postData.text, likes: 0, comments: [], username: randomUser, userInitials: initials};
        setPosts(function(prevPosts) {
          return [newPost, ...prevPosts];
        });
        setShowForm(false);
        setPosting(false);
      } catch (err) {
        alert('Failed nga diba, wag na'); 
        console.log('Error creating post:', err);
        setPosting(false);
      }
    }, 1500);
  }

  function likePost(id) {
    setPosts(function(currentPosts) {
      return currentPosts.map(function(post) {
        if (post.id === id) {
          return { ...post, likes: post.likes + 1 };
        } else {
          return post;
        }
      });
    });
  }

  function deletePost(id) {
    setPosts(function(currentPosts) {
      return currentPosts.filter(function(post) {
        return post.id !== id;
      });
    });
  }

  function addComment(postId) {
    const comment = commentInputs[postId];
    if (comment && comment.trim()) {
      setPosts(function(currentPosts) {
        return currentPosts.map(function(post) {
          if (post.id === postId) {
            return { ...post, comments: [...post.comments, comment.trim()] };
          } else {
            return post;
          }
        });
      });
      
      const newInputs = { ...commentInputs };
      newInputs[postId] = '';
      setCommentInputs(newInputs);
    }
  }

  function updateComment(postId, value) {
    const newInputs = { ...commentInputs };
    newInputs[postId] = value;
    setCommentInputs(newInputs);
  }

  function retryLoad() {
    loadPosts();
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNewPost={function() { setShowForm(!showForm); }} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="mb-4">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
            <p className="text-gray-600">Loading pa ngani</p>
          </div>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNewPost={function() { setShowForm(!showForm); }} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-white border rounded-lg p-8 text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Araayyy kooo</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={retryLoad}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">wag mo na subukan</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewPost={function() { setShowForm(!showForm); }} />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <PostForm showForm={showForm} setShowForm={setShowForm}onAddPost={addPost} loading={posting}/>
        {posts.length === 0 ? (
          <div className="bg-white border rounded-lg p-12 text-center">
            <div className="text-gray-300 text-6xl mb-4"></div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">walang posts yet</h3>
            <p className="text-gray-600 mb-4">Share your tot</p>
            <button
              onClick={function() { setShowForm(true); }}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">first post</button>
          </div>
        ) : (
          posts.map(function(post) {
            return (
              <Post key={post.id} post={post} onDeletePost={deletePost} onLikePost={likePost} commentInputs={commentInputs} updateComment={updateComment} onAddComment={addComment}/>
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;
