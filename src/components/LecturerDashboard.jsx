import { useState, useEffect } from 'react';
import axios from 'axios';

const LecturerDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('feed');
  const [list, setList] = useState([]);
  
  // Compose States
  const [msg, setMsg] = useState('');
  const [cat, setCat] = useState('Academic Issue');
  const [course, setCourse] = useState('');
  const [targetStudent, setTargetStudent] = useState('');
  const [feedback, setFeedback] = useState('');

  const getData = async () => {
    try {
      const res = await axios.get('https://alaminapi.pythonanywhere.com/api/complaints');
      setList(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const handleUpdate = async (id, status) => {
  await axios.patch(`https://alaminapi.pythonanywhere.com/api/complaints/${id}`, { 
    status: status,
    response: feedback || 'Issue acknowledged.' 
  });
  setFeedback(''); // Clear input
  getData(); // Refresh feed
  }; 
  
  const sendComplaint = async () => {
    const payload = {
      sender_id: user.username, // Using the logged-in user's name/ID
      message: msg,
      category: cat,
      course: course || 'N/A',
      student_matric: targetStudent || 'N/A'
    };

    try {
      await axios.post('https://alaminapi.pythonanywhere.com/api/complaints', payload);
      alert('Report Submitted Successfully');
      // Reset form
      setMsg('');
      setCourse('');
      setTargetStudent('');
      setActiveTab('feed');
      getData();
    } catch (err) {
      alert('Error submitting report');
    }
  };

  const handleStatus = async (id, status) => {
    await axios.patch(`https://alaminapi.pythonanywhere.com/api/complaints/${id}`, { status });
    getData();
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div style={{ padding: '30px', backgroundColor: '#f4f7f4', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      
      {/* AL-HIKMAH BRANDED HEADER */}
      <div style={{ backgroundColor: '#036000', padding: '25px', borderRadius: '12px', marginBottom: '30px', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.15)' }}>
        <h2 style={{ color: '#ffffff', margin: 0, fontWeight: '900', letterSpacing: '1px' }}>LECTURER COMPLAINT PORTAL</h2>
        <p style={{ color: '#ffeb3b', margin: '5px 0 0 0', fontWeight: 'bold', fontSize: '0.95em' }}>Wisdom and Morality in Academic Excellence</p>
      </div>

      <nav style={{ marginBottom: '30px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button 
          onClick={() => setActiveTab('feed')} 
          style={{ 
            padding: '12px 25px', borderRadius: '5px', border: 'none', 
            backgroundColor: activeTab === 'feed' ? '#036000' : '#ffffff',
            color: activeTab === 'feed' ? 'white' : '#036000',
            fontWeight: '900', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', cursor: 'pointer', transition: '0.3s'
          }}
        >
          MANAGE FEEDBACK
        </button>
        <button 
          onClick={() => setActiveTab('compose')} 
          style={{ 
            padding: '12px 25px', borderRadius: '5px', border: 'none', 
            backgroundColor: activeTab === 'compose' ? '#036000' : '#ffffff',
            color: activeTab === 'compose' ? 'white' : '#036000',
            fontWeight: '900', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', cursor: 'pointer', transition: '0.3s'
          }}
        >
          COMPOSE REPORT
        </button>
      </nav>

      {activeTab === 'feed' ? (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h3 style={{ color: '#000000', fontWeight: '900', marginBottom: '20px' }}>GLOBAL FEEDBACK STREAM</h3>
          {list.length === 0 ? <p style={{ fontWeight: 'bold' }}>No records found.</p> : list.map((item) => (
            <div 
              key={item.complaint_id} 
              style={{ 
                backgroundColor: 'white', borderLeft: `8px solid ${item.status === 'resolved' ? '#036000' : '#E53D34'}`,
                padding: '25px', marginBottom: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' 
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <span style={{ fontSize: '1.1em', fontWeight: '900', color: '#000000' }}>FROM: {item.sender_id.toUpperCase()}</span>
                <span style={{ 
                  backgroundColor: item.status === 'resolved' ? '#036000' : '#E53D34', 
                  color: 'white', padding: '5px 15px', borderRadius: '4px', fontWeight: '900', fontSize: '0.8em' 
                }}>
                  {item.status.toUpperCase()}
                </span>
              </div>

              <p style={{ color: '#000000', fontWeight: 'bold', margin: '10px 0' }}>
                <span style={{ color: '#036000' }}>CATEGORY:</span> {item.category} | <span style={{ color: '#036000' }}>COURSE:</span> {item.course}
              </p>
              
              {item.student_matric !== 'N/A' && (
                <p style={{ color: '#E53D34', fontWeight: '900' }}>REGARDING STUDENT: {item.student_matric}</p>
              )}
              
              <div style={{ 
                background: '#f1f8e9', padding: '15px', borderRadius: '8px', border: '1px solid #c8e6c9',
                color: '#000000', fontWeight: '500', lineHeight: '1.6', wordBreak: 'break-word' 
              }}>
                {item.message}
              </div>
              
              <div style={{ marginTop: '20px', borderTop: '2px solid #eee', paddingTop: '15px' }}>
                <p style={{ color: '#000000', fontWeight: '900' }}>CURRENT RESPONSE:</p>
                <div style={{ padding: '10px', background: '#fff9c4', borderRadius: '5px', marginBottom: '15px', color: '#000', fontWeight: 'bold' }}>
                  {item.response || 'NO RESPONSE RECORDED YET.'}
                </div>
                
                <input 
                  placeholder="Type official response here..." 
                  onChange={(e) => setFeedback(e.target.value)} 
                  style={{ width: '100%', marginBottom: '15px', padding: '12px', borderRadius: '5px', border: '2px solid #ccc', boxSizing: 'border-box', fontWeight: 'bold' }}
                />
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => handleUpdate(item.complaint_id, 'being fixed')}
                    style={{ background: '#0288d1', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', fontWeight: '900', cursor: 'pointer' }}
                  >
                    UPDATE & FIX
                  </button>
                  <button 
                    onClick={() => handleUpdate(item.complaint_id, 'resolved')} 
                    style={{ background: '#036000', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', fontWeight: '900', cursor: 'pointer' }}
                  >
                    MARK AS RESOLVED
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '15px', border: '3px solid #036000', maxWidth: '600px', margin: '0 auto', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: '0', color: '#036000', fontWeight: '900', textAlign: 'center', fontSize: '1.5em' }}>SUBMIT NEW REPORT</h3>
          
          <label style={{ fontWeight: '900', color: '#000', display: 'block', marginBottom: '8px' }}>REPORT TYPE</label>
          <select 
            style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '5px', border: '2px solid #ccc', fontWeight: 'bold' }}
            value={cat} onChange={(e) => setCat(e.target.value)}
          >
            <option value="Academic Issue">Academic Issue</option>
            <option value="Student Misconduct">Student Misconduct</option>
            <option value="Facility Complaint">Facility Complaint</option>
            <option value="Administrative">Administrative</option>
          </select>

          <label style={{ fontWeight: '900', color: '#000', display: 'block', marginBottom: '8px' }}>COURSE CODE</label>
          <input 
            type="text" placeholder="e.g. SEN411" 
            style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '5px', border: '2px solid #ccc', boxSizing: 'border-box', fontWeight: 'bold' }}
            value={course} onChange={(e) => setCourse(e.target.value)} 
          />

          <label style={{ fontWeight: '900', color: '#000', display: 'block', marginBottom: '8px' }}>TARGET STUDENT MATRIC</label>
          <input 
            type="text" placeholder="e.g. 20/03SEN001" 
            style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '5px', border: '2px solid #ccc', boxSizing: 'border-box', fontWeight: 'bold' }}
            value={targetStudent} onChange={(e) => setTargetStudent(e.target.value)} 
          />

          <label style={{ fontWeight: '900', color: '#000', display: 'block', marginBottom: '8px' }}>REPORT DETAILS</label>
          <textarea 
            placeholder="Provide a detailed description..." 
            value={msg} onChange={(e) => setMsg(e.target.value)} 
            rows="6" 
            style={{ width: '100%', padding: '12px', marginBottom: '25px', borderRadius: '5px', border: '2px solid #ccc', boxSizing: 'border-box', fontWeight: 'bold' }}
          />

          <button 
            onClick={sendComplaint} 
            style={{ width: '100%', padding: '15px', background: '#036000', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: '900', fontSize: '1.1em' }}
          >
            SUBMIT OFFICIAL REPORT
          </button>
        </div>
      )}
    </div>
  );
};

export default LecturerDashboard;