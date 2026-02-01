import { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('feed'); 
  const [complaints, setComplaints] = useState([]);
  
  // Compose States
  const [msg, setMsg] = useState('');
  const [cat, setCat] = useState('Course Registration');
  const [course, setCourse] = useState('');
  const [targetStudent, setTargetStudent] = useState('');

  const fetchData = async () => {
    try {
      const res = await axios.get('https://alaminapi.pythonanywhere.com/api/complaints');
      setComplaints(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const sendComplaint = async () => {
    const payload = {
      sender_id: user.username, // Uses student's matric number from login
      message: msg,
      category: cat,
      course: course || 'N/A',
      student_matric: targetStudent || 'N/A'
    };

    try {
      await axios.post('https://alaminapi.pythonanywhere.com/api/complaints', payload);
      alert('Complaint Submitted Successfully');
      // Reset and switch view
      setMsg('');
      setCourse('');
      setTargetStudent('');
      setActiveTab('feed');
      fetchData();
    } catch (err) {
      alert('Failed to submit complaint');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

return (
    <div style={{ padding: '30px', backgroundColor: '#f4f7f4', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* AL-HIKMAH HEADER */}
      <div style={{ backgroundColor: '#036000', padding: '20px', borderRadius: '12px', marginBottom: '25px', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>
        <h2 style={{ color: '#ffffff', margin: 0, fontWeight: '900', letterSpacing: '1.5px' }}>AL-HIKMAH UNIVERSITY FCET COMPLAINT MANAGEMENT PORTAL</h2>
        <p style={{ color: '#ffeb3b', margin: '5px 0 0 0', fontWeight: 'bold', fontSize: '0.9em' }}>Learning for Wisdom and Morality</p>
      </div>
      
      <nav style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
        <button 
          onClick={() => setActiveTab('feed')} 
          style={{ 
            padding: '12px 25px', borderRadius: '5px', border: 'none', 
            backgroundColor: activeTab === 'feed' ? '#036000' : '#ffffff',
            color: activeTab === 'feed' ? 'white' : '#036000',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontWeight: '900', cursor: 'pointer', transition: '0.3s'
          }}
        >
          PUBLIC FEED
        </button>
        <button 
          onClick={() => setActiveTab('compose')} 
          style={{ 
            padding: '12px 25px', borderRadius: '5px', border: 'none', 
            backgroundColor: activeTab === 'compose' ? '#036000' : '#ffffff',
            color: activeTab === 'compose' ? 'white' : '#036000',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontWeight: '900', cursor: 'pointer', transition: '0.3s'
          }}
        >
          NEW COMPLAINT
        </button>
      </nav>

      {activeTab === 'feed' ? (
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          {complaints.length === 0 ? <p style={{ color: '#000', fontWeight: 'bold' }}>No reports currently available.</p> : complaints.map(item => (
            <div 
              key={item.complaint_id} 
              style={{ 
                backgroundColor: 'white',
                borderTop: `5px solid ${item.status === 'resolved' ? '#036000' : '#E53D34'}`,
                margin: '20px 0', padding: '25px', borderRadius: '8px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.08)' 
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                <span style={{ fontSize: '1.2em', fontWeight: '900', color: '#036000', wordBreak: 'break-word', maxWidth: '70%' }}>
                  {item.category.toUpperCase()}
                </span>
                <span style={{ 
                  backgroundColor: item.status === 'resolved' ? '#036000' : '#E53D34', 
                  color: '#ffffff', 
                  padding: '6px 14px', borderRadius: '4px', fontSize: '0.8em', fontWeight: '900',
                  textTransform: 'uppercase'
                }}>
                  {item.status}
                </span>
              </div>

              <div style={{ fontSize: '1em', color: '#000000', margin: '15px 0', padding: '10px', backgroundColor: '#f9f9f9', borderLeft: '4px solid #ffeb3b' }}>
                <strong>COURSE:</strong> {item.course} | <strong>BY:</strong> {item.sender_id} 
              </div>

              <div style={{ 
                background: '#ffffff', padding: '5px', color: '#000000', fontSize: '1.1em', lineHeight: '1.6',
                wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'pre-wrap' 
              }}>
                {item.message}
              </div>
              {item.response && item.response.trim().length > 0 ? (
                  <div style={{ 
                    marginTop: '15px', 
                    padding: '15px', 
                    backgroundColor: '#fff9c4', 
                    borderLeft: '5px solid #036000', 
                    borderRadius: '4px' 
                  }}>
                    <strong style={{ color: '#036000', display: 'block', marginBottom: '5px' }}>
                      OFFICIAL RESPONSE:
                    </strong>
                    <p style={{ margin: 0, color: '#000', fontWeight: 'bold', fontStyle: 'italic' }}>
                      {item.response}
                    </p>
                  </div>
                ) : (
                  <div style={{ marginTop: '10px', padding: '10px', background: '#eee', borderRadius: '4px' }}>
                    <small style={{ color: '#777', fontWeight: 'bold' }}>
                      STATUS: PENDING OFFICIAL REVIEW
                    </small>
                  </div>
                )}
              <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                <small style={{ color: '#000000', fontWeight: '900' }}>SUBMITTED: {item.timestamp}</small>
              </div>
            </div>
            
          ))}
        </div>
        
      ) : (
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '15px', border: '2px solid #036000', maxWidth: '550px', margin: '0 auto' }}>
          <h3 style={{ marginTop: '0', color: '#036000', fontWeight: '900', textAlign: 'center' }}>NEW REPORT FORM</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.9em', fontWeight: '900', color: '#000', display: 'block', marginBottom: '8px' }}>CATEGORY</label>
            <select style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '2px solid #ccc', fontWeight: 'bold' }} value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="Course Registration">Course Registration</option>
              <option value="Academic Issue">Academic Issue</option>
              <option value="Lecturer Conduct">Lecturer Conduct</option>
              <option value="Accommodation">Accommodation</option>
            </select>
          </div>

          <label style={{ fontSize: '0.9em', fontWeight: '900', color: '#000', display: 'block', marginBottom: '5px' }}>COURSE CODE</label>
          <input 
            placeholder="e.g., SEN411" 
            style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            value={course} onChange={(e) => setCourse(e.target.value)} 
          />
              <label style={{ fontSize: '0.9em', fontWeight: '900', color: '#000', display: 'block', marginBottom: '5px' }}>Target Student Matric/Lecturer Name</label>
          <input 
            placeholder="Target Student Matric (Optional)" 
            style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            value={targetStudent}
            onChange={(e) => setTargetStudent(e.target.value)} 
          />

        

          <label style={{ fontSize: '0.9em', fontWeight: '900', color: '#000', display: 'block', marginBottom: '5px' }}>MESSAGE DETAILS</label>
          <textarea 
            placeholder="Type your complaint here..." 
            rows="6"
            style={{ width: '100%', padding: '12px', marginBottom: '25px', borderRadius: '5px', border: '2px solid #ccc', boxSizing: 'border-box', fontSize: '1em' }}
            value={msg} onChange={(e) => setMsg(e.target.value)} 
          />
          

          <button 
            onClick={sendComplaint} 
            style={{ width: '100%', padding: '15px', background: '#036000', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: '900', fontSize: '1.1em' }}
          >
            SUBMIT TO UNIVERSITY
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;