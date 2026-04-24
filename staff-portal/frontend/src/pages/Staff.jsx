import React, { useState, useEffect } from 'react';
import API from '../api';

const Staff = () => {
  const [staffList, setStaffList] = useState([]);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await API.get('/profile/all');
        setStaffList(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStaff();
  }, []);

  const departments = ['All', ...new Set(staffList.map(s => s.department))];

  const filtered = staffList.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.designation.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div>
      <h5 className="fw-bold mb-3">👥 Staff Directory</h5>

      {/* Search and filter */}
      <div className="row mb-4">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="🔍 Search by name or designation..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="row">
        {filtered.length === 0 ? (
          <div className="text-center text-muted">No staff found.</div>
        ) : (
          filtered.map(s => {
            const initials = s.name.split(' ').map(n => n[0]).join('').toUpperCase();
            return (
              <div key={s._id} className="col-md-3 mb-4">
                <div className="card staff-card">
                  <div className="staff-avatar">{initials}</div>
                  <h6 className="fw-bold mb-0">{s.name}</h6>
                  <small className="text-muted">{s.designation}</small>
                  <div className="mt-2">
                    <span className="badge bg-primary">{s.department}</span>
                    {s.role === 'hod' && <span className="badge-hod ms-1">HOD</span>}
                  </div>
                  {s.bio && <p className="text-muted mt-2" style={{ fontSize: '0.8rem' }}>{s.bio}</p>}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Staff;
