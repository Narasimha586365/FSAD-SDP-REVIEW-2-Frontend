import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ActivityForm = () => {
  const { addActivity } = useAppContext();
  const [formData, setFormData] = useState({
    activityName: '',
    activityCategory: '',
    role: '',
    duration: '',
    skills: '',
    startDate: '',
    endDate: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s);

    addActivity({
      ...formData,
      skills: skillsArray
    });

    toast.success('🎉 Activity added successfully!', {
      position: 'top-right',
      autoClose: 3000,
      theme: 'colored',
    });

    setFormData({
      activityName: '',
      activityCategory: '',
      role: '',
      duration: '',
      skills: '',
      startDate: '',
      endDate: ''
    });
  };

  return (
    <>
      <ToastContainer />
      <div className="form-container">
        <h2>➕ Add New Activity</h2>
        <p className="form-description">
          Create activities for students to enroll in
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Activity Name *</label>
            <input
              type="text"
              name="activityName"
              value={formData.activityName}
              onChange={handleChange}
              placeholder="e.g., Coding Workshop"
              required
            />
          </div>

          <div className="form-group">
            <label>Activity Type *</label>
            <select
              name="activityCategory"
              value={formData.activityCategory}
              onChange={handleChange}
              required
            >
              <option value="">Select Activity Type</option>
              <option value="sports">⚽ Sports Competitions</option>
              <option value="cultural">🎭 Cultural Events</option>
              <option value="ncc">🏅 NCC / NSS Participation</option>
              <option value="club">🎪 Club Activities</option>
              <option value="entrepreneurship">💡 Entrepreneurship</option>
              <option value="others">🌟 Others</option>
            </select>
          </div>

          <div className="form-group">
            <label>Role *</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g., Participant, Member"
              required
            />
          </div>

          <div className="form-group">
            <label>Duration *</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 1 month, 2 days"
              required
            />
          </div>

          <div className="form-group">
            <label>Skills (comma separated) *</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g., Programming, Teamwork, Leadership"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date *</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            ✅ Add Activity
          </button>
        </form>
      </div>
    </>
  );
};

export default ActivityForm;
