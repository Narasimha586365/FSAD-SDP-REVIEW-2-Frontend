import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const ParticipationTimeline = ({ participations }) => {
  const { currentUser, addEnrollment, activityList, addAchievement } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [enrolledActivities, setEnrolledActivities] = useState({});
  const [completedWork, setCompletedWork] = useState({});
  const [showHistory, setShowHistory] = useState(false);

  // Combine default participations with admin-added activities
  const allActivities = [...participations, ...activityList];

  const categories = [
    { id: 'sports', label: 'Sports Competitions', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 'cultural', label: 'Cultural Events', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 'ncc', label: 'NCC / NSS Participation', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 'club', label: 'Club Activities', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { id: 'entrepreneurship', label: 'Entrepreneurship', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
    { id: 'others', label: 'Others', gradient: 'linear-gradient(135deg, #fa8bff 0%, #2bd2ff 100%)' }
  ];

  const filteredParticipations = selectedCategory === 'all' 
    ? allActivities 
    : allActivities.filter(p => p.activityCategory?.toLowerCase() === selectedCategory);

  const handleEnroll = (id) => {
    setEnrolledActivities(prev => ({ ...prev, [id]: true }));
    const activity = allActivities.find(p => p.id === id);
    if (activity && currentUser) {
      addEnrollment({
        studentId: currentUser.id,
        studentName: currentUser.name,
        activityId: activity.id,
        activityName: activity.activityName,
        status: 'enrolled'
      });
    }
  };

  const handleCompleteWork = (id) => {
    setCompletedWork(prev => ({ ...prev, [id]: true }));
    
    // Automatically create achievement when work is completed
    const activity = allActivities.find(p => p.id === id);
    if (activity && currentUser) {
      addAchievement({
        studentId: currentUser.id,
        title: `Completed ${activity.activityName}`,
        category: 'participation',
        activityCategory: activity.activityCategory,
        description: `Successfully completed ${activity.activityName} activity`,
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const downloadCertificate = (activityName) => {
    alert(`Certificate for "${activityName}" downloaded successfully!`);
  };

  return (
    <div className="participation-timeline">
      <div className="category-filter-section">
        <h3>Explore Various Categories of Activities</h3>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              style={{ background: category.gradient }}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        {selectedCategory !== 'all' && (
          <button 
            className="clear-filter-btn"
            onClick={() => setSelectedCategory('all')}
          >
            Show All
          </button>
        )}
      </div>
      
      <div style={{
        margin: '30px 0 20px 0',
        padding: '15px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
          🎯 Upcoming Activities
        </h2>
      </div>
      
      {filteredParticipations.length > 0 ? (
        <div className="timeline">
          {filteredParticipations.map(participation => (
            <div key={participation.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3>{participation.activityName}</h3>
                    <p className="role"><strong>Role:</strong> {participation.role}</p>
                    <p className="duration">⏱️ <strong>Duration:</strong> {participation.activityName === 'Hackathon Participation' ? '2 days' : '1 month'}</p>
                    <p className="dates">
                      📅 {participation.activityName === 'Hackathon Participation' ? '15/3/2026 - 17/3/2026' : '15/3/2026 - 15/4/2026'}
                    </p>
                    {participation.skills && participation.skills.length > 0 && (
                      <div className="skills">
                        <strong>Skills:</strong>
                        <div className="skill-tags">
                          {participation.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div style={{ marginLeft: '20px' }}>
                    {enrolledActivities[participation.id] ? (
                      completedWork[participation.id] ? (
                        <div style={{
                          padding: '10px 20px',
                          background: '#10b981',
                          color: 'white',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          textAlign: 'center'
                        }}>
                          ✓ Work Completed
                        </div>
                      ) : (
                        <button
                          onClick={() => handleCompleteWork(participation.id)}
                          style={{
                            padding: '10px 20px',
                            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '16px'
                          }}
                        >
                          Complete Work
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => handleEnroll(participation.id)}
                        style={{
                          padding: '10px 20px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '16px',
                          transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      >
                        Enroll
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-data">
          <p>📭 No participation records yet.</p>
        </div>
      )}

      {/* History Section */}
      <div style={{ marginTop: '40px' }}>
        <button
          onClick={() => setShowHistory(!showHistory)}
          style={{
            padding: '12px 30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '18px',
            marginBottom: '20px'
          }}
        >
          {showHistory ? '▼ Hide History' : '▶ View History'}
        </button>

        {showHistory && (
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '20px', fontSize: '24px' }}>📜 Participation History</h3>
            
            {Object.keys(enrolledActivities).length === 0 ? (
              <p style={{ color: '#666', fontSize: '16px' }}>⚠️ You must enroll in activities to view history.</p>
            ) : (
              <div>
                {filteredParticipations.filter(p => enrolledActivities[p.id]).map(participation => (
                  <div key={participation.id} style={{
                    background: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '10px',
                    marginBottom: '15px',
                    border: '2px solid #e0e0e0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>{participation.activityName}</h4>
                        <p style={{ margin: '5px 0', color: '#666' }}>
                          <strong>Status:</strong> {completedWork[participation.id] ? '✅ Completed' : '⏳ In Progress'}
                        </p>
                        <p style={{ margin: '5px 0', color: '#666' }}>
                          <strong>Duration:</strong> 1 month (15/3/2026 - 15/4/2026)
                        </p>
                      </div>
                      <div>
                        {completedWork[participation.id] ? (
                          <button
                            onClick={() => downloadCertificate(participation.activityName)}
                            style={{
                              padding: '12px 25px',
                              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                              color: 'white',
                              border: 'none',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontWeight: 'bold',
                              fontSize: '16px'
                            }}
                          >
                            💾 Download Certificate
                          </button>
                        ) : (
                          <div style={{
                            padding: '12px 25px',
                            background: '#e0e0e0',
                            color: '#666',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '16px'
                          }}>
                            🔒 Complete work first
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipationTimeline;
