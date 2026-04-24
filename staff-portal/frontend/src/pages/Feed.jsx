import React, { useState, useEffect } from 'react';
import API from '../api';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';

const departments = ['All', 'CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'MBA', 'MCA'];

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', department: '' });
  const [image, setImage] = useState(null);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const fetchPosts = async () => {
    try {
      const query = filter !== 'All' ? `?department=${filter}` : '';
      const res = await API.get(`/posts${query}`);
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, [filter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;
    setPosting(true);
    try {
      const data = new FormData();
      data.append('title', form.title);
      data.append('content', form.content);
      data.append('department', form.department);
      if (image) data.append('image', image);

      const res = await API.post('/posts', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setPosts([res.data, ...posts]);
      setForm({ title: '', content: '', department: '' });
      setImage(null);
    } catch (err) {
      console.error(err);
    } finally {
      setPosting(false);
    }
  };

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p._id !== id));
  };

  return (
    <div className="row">
      {/* Left: Create Post */}
      <div className="col-md-4">
        <div className="card p-3">
          <h6 className="fw-bold mb-3">📝 Create Post</h6>
          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-2"
              placeholder="Title"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              className="form-control mb-2"
              rows="3"
              placeholder="What's on your mind?"
              value={form.content}
              onChange={e => setForm({ ...form, content: e.target.value })}
              required
            />
            <select
              className="form-select mb-2"
              value={form.department}
              onChange={e => setForm({ ...form, department: e.target.value })}
            >
              <option value="">All Departments</option>
              {departments.slice(1).map(d => <option key={d}>{d}</option>)}
            </select>
            <input
              type="file"
              className="form-control mb-2"
              accept="image/*"
              onChange={e => setImage(e.target.files[0])}
            />
            <button className="btn btn-primary w-100" type="submit" disabled={posting}>
              {posting ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>

        {/* User info card */}
        <div className="card p-3 text-center mt-3">
          <div className="staff-avatar mx-auto">
            {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <h6 className="mt-2 mb-0">{user?.name}</h6>
          <small className="text-muted">{user?.designation}</small>
          <span className="badge bg-primary mt-1">{user?.department}</span>
          {user?.role === 'hod' && <span className="badge-hod mt-1 d-inline-block">HOD</span>}
        </div>
      </div>

      {/* Right: Feed */}
      <div className="col-md-8">
        {/* Department filter */}
        <div className="d-flex gap-2 flex-wrap mb-3">
          {departments.map(d => (
            <button
              key={d}
              className={`btn btn-sm ${filter === d ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter(d)}
            >
              {d}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center text-muted py-5">No posts yet. Be the first to post!</div>
        ) : (
          posts.map(post => (
            <PostCard key={post._id} post={post} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;
