import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const PostCard = ({ post, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);

  const isLiked = likes.includes(user.id);

  const handleLike = async () => {
    try {
      const res = await API.put(`/posts/like/${post._id}`);
      setLikes(res.data.likes);
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await API.post(`/posts/comment/${post._id}`, { text: commentText });
      setComments(res.data);
      setCommentText('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this post?')) {
      try {
        await API.delete(`/posts/${post._id}`);
        onDelete(post._id);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const initials = post.user?.name?.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className="avatar">{initials}</div>
          <div>
            <strong>{post.user?.name}</strong>
            <div className="text-muted" style={{ fontSize: '0.8rem' }}>
              {post.user?.designation} — {post.user?.department}
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-2">
          {post.department && <span className="badge bg-info">{post.department}</span>}
          {post.user?._id === user.id && (
            <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>🗑</button>
          )}
        </div>
      </div>

      <div className="card-body">
        <h6 className="fw-bold">{post.title}</h6>
        <p>{post.content}</p>
        {post.image && <img src={`http://localhost:5000${post.image}`} alt="post" className="post-image" />}
      </div>

      <div className="card-footer bg-white">
        <div className="d-flex gap-3 mb-2">
          <button className={`like-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
            👍 Like {likes.length > 0 && `(${likes.length})`}
          </button>
          <button className="like-btn" onClick={() => setShowComments(!showComments)}>
            💬 Comment {comments.length > 0 && `(${comments.length})`}
          </button>
        </div>

        {showComments && (
          <div>
            {comments.map((c, i) => (
              <div key={i} className="d-flex gap-2 mb-2">
                <strong style={{ fontSize: '0.85rem' }}>{c.name}:</strong>
                <span className="comment-box">{c.text}</span>
              </div>
            ))}
            <form onSubmit={handleComment} className="d-flex gap-2 mt-2">
              <input
                className="form-control form-control-sm"
                placeholder="Write a comment..."
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit">Post</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
