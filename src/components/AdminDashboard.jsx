import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = ({ user }) => {
  const [view, setView] = useState('complaints'); 
  const [complaints, setComplaints] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);

  const fetchData = async () => {
    try {
      const compRes = await axios.get('https://alaminapi.pythonanywhere.com/api/complaints');
      setComplaints(compRes.data);
      
      const userRes = await axios.get('https://alaminapi.pythonanywhere.com/api/users/pending');
      setPendingUsers(userRes.data);
    } catch (err) {
      console.error('Data sync failed:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    await axios.patch(`https://alaminapi.pythonanywhere.com/api/complaints/${id}`, { status: newStatus });
    fetchData();
  };

  const approveUser = async (userId, assignedRole) => {
    await axios.patch(`https://alaminapi.pythonanywhere.com/api/users/verify/${userId}`, { role: assignedRole });
    fetchData();
  };

  const rejectUser = async (userId) => {
    if (window.confirm("Reject and delete this registration request?")) {
      await axios.delete(`https://alaminapi.pythonanywhere.com/api/users/${userId}`);
      fetchData();
    }
  };

  const removeComplaint = async (id) => {
    if (!user || !user.username) {
      alert("Error: Admin identity not found.");
      return;
    }

    try {
      await axios.delete(`https://alaminapi.pythonanywhere.com/api/complaints/${id}`, {
        data: { username: user.username } 
      });
      alert('Record removed successfully.');
      fetchData(); 
    } catch (err) {
      alert('Delete failed: ' + (err.response?.data?.error || 'Unknown error'));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: '30px', backgroundColor: '#f4f7f4', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      
      {/* BRANDED HEADER */}
      <div style={{ backgroundColor: '#036000', padding: '20px', borderRadius: '10px', marginBottom: '25px', textAlign: 'center', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: 'white', margin: 0, fontWeight: '900' }}>ADMIN COMPLAINT CONTROL CENTER</h2>
        <p style={{ color: '#ffeb3b', margin: '5px 0 0 0', fontWeight: 'bold' }}>Al-Hikmah University Management</p>
      </div>
      
      {/* NAVIGATION */}
      <div style={{ marginBottom: '25px', display: 'flex', gap: '15px' }}>
        <button 
          onClick={() => setView('complaints')} 
          style={{ 
            padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', border: 'none',
            backgroundColor: view === 'complaints' ? '#036000' : '#ffffff',
            color: view === 'complaints' ? 'white' : '#036000',
            fontWeight: '900', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
          MANAGE COMPLAINTS
        </button>
        <button 
          onClick={() => setView('users')} 
          style={{ 
            padding: '12px 20px', cursor: 'pointer', borderRadius: '5px', border: 'none',
            backgroundColor: view === 'users' ? '#036000' : '#ffffff',
            color: view === 'users' ? 'white' : '#036000',
            fontWeight: '900', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
          PENDING REGISTRATIONS ({pendingUsers.length})
        </button>
      </div>

      {view === 'complaints' ? (
        <section style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#036000', borderBottom: '2px solid #ffeb3b', paddingBottom: '10px' }}>SYSTEM COMPLAINTS</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#036000', color: 'white' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>SENDER</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>MESSAGE</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>STATUS</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>UPDATE</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.complaint_id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#000' }}>{c.complaint_id}</td>
                  <td style={{ padding: '12px', color: '#000' }}>{c.sender_id}</td>
                  <td style={{ padding: '12px', maxWidth: '300px', fontSize: '0.9em', color: '#000', wordBreak: 'break-word' }}>{c.message}</td>
                  <td style={{ padding: '12px', fontWeight: '900', color: c.status === 'resolved' ? '#036000' : '#E53D34' }}>{c.status.toUpperCase()}</td>
                  <td style={{ padding: '12px' }}>
                    <select 
                      value={c.status} 
                      onChange={(e) => handleStatusChange(c.complaint_id, e.target.value)}
                      style={{ padding: '5px', borderRadius: '4px', border: '1px solid #036000', fontWeight: 'bold' }}>
                      <option value="unresolved">Unresolved</option>
                      <option value="being fixed">Being Fixed</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <button 
                      onClick={() => removeComplaint(c.complaint_id)} 
                      style={{ color: 'white', background: '#E53D34', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <section style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#036000', borderBottom: '2px solid #ffeb3b', paddingBottom: '10px' }}>PENDING USER VERIFICATION</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#036000', color: 'white' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>USERNAME</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold', color: '#000' }}>{u.username}</td>
                  <td style={{ padding: '12px' }}>
                    <button onClick={() => approveUser(u.id, 'student')} style={{ background: '#036000', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' }}>MAKE STUDENT</button>
                    <button onClick={() => approveUser(u.id, 'lecturer')} style={{ background: '#036000', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' }}>MAKE LECTURER</button>
                    <button onClick={() => rejectUser(u.id)} style={{ background: '#E53D34', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>REJECT</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
};

export default AdminDashboard;