import { useState } from 'react';
import axios from 'axios';

const ComplaintForm = ({ user }) => {
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('course_registration');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      sender_id: user.id,
      message: message,
      category: category,
      course: 'CSC101', // Static for initial test
      student_matric: user.role === 'lecturer' ? 'U2021/123' : null
    };

    try {
      const res = await axios.post('http://127.0.0.1:5000/api/complaints', payload);
      alert('Complaint Sent! ID: ' + res.data.complaint_id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Post a Complaint</h3>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="course_registration">Course Registration</option>
        <option value="academic_issue">Academic Issue</option>
      </select>
      <textarea 
        placeholder="Describe the issue..." 
        onChange={(e) => setMessage(e.target.value)} 
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default ComplaintForm;