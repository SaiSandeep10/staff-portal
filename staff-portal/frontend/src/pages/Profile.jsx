import React, { useState, useEffect } from 'react';
import API from '../api';
import { useAuth } from '../context/AuthContext';

const departments = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'MBA', 'MCA'];

const Profile = () => {
  const { user, login, token } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ bio: '', designation: '', department: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/profile/me');
        setProfile(res.data);
        setForm({ bio: res.data.bio, designation: res.data.designation, department: res.data.department });
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put('/profile/update', form);
      setProfile(res.data);
      // Update context user too
      login({ ...user, designation: res.data.designation, department: res.data.department }, token);
      setEditing(false);
      setMsg('Profile updated successfully!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  if (!profile) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;

  const initials = profile.name?.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card p-4">
          <div className="text-center mb-4">
            <div className="staff-avatar mx-auto" style={{ width: 80, height: 80, fontSize: '2rem' }}>
              {initials}
            </div>
            <h4 className="mt-3 mb-0">{profile.name}</h4>
            <p className="text-muted mb-1">{profile.email}</p>
            {profile.role === 'hod' && <span className="badge-hod">HOD</span>}
          </div>

          {msg && <div className="alert alert-success">{msg}</div>}

          {!editing ? (
            <>
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <td className="fw-bold text-muted">Designation</td>
                    <td>{profile.designation}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">Department</td>
                    <td><span className="badge bg-primary">{profile.department}</span></td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">Bio</td>
                    <td>{profile.bio || <span className="text-muted">No bio yet</span>}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">Joined</td>
                    <td>{new Date(profile.createdAt).toLocaleDateString()}</td>
                  </tr>
                </tbody>
              </table>
              <button className="btn btn-primary" onClick={() => setEditing(true)}>✏️ Edit Profile</button>
            </>
          ) : (
            <form onSubmit={handleUpdate}>
              <div className="mb-3">
                <label className="form-label">Designation</label>
                <input
                  className="form-control"
                  value={form.designation}
                  onChange={e => setForm({ ...form, designation: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Department</label>
                <select
                  className="form-select"
                  value={form.department}
                  onChange={e => setForm({ ...form, department: e.target.value })}
                >
                  {departments.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Bio</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Tell something about yourself..."
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
