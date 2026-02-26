import React, { useState } from 'react';

const ParticipationTimeline = ({ participations }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'sports', label: 'Sports Competitions', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 'cultural', label: 'Cultural Events', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 'ncc', label: 'NCC / NSS Participation', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 'club', label: 'Club Activities', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
  ];

  const filteredParticipations = selectedCategory === 'all' 
    ? participations 
    : participations.filter(p => p.category?.toLowerCase() === selectedCategory);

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
      
      {filteredParticipations.length > 0 ? (
        <div className="timeline">
          {filteredParticipations.map(participation => (
            <div key={participation.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{participation.activityName}</h3>
                <p className="role"><strong>Role:</strong> {participation.role}</p>
                <p className="duration">⏱️ <strong>Duration:</strong> {participation.duration}</p>
                <p className="dates">
                  📅 {new Date(participation.startDate).toLocaleDateString('en-IN')} - {new Date(participation.endDate).toLocaleDateString('en-IN')}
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
            </div>
          ))}
        </div>
      ) : (
        <div className="no-data">
          <p>📭 No participation records yet.</p>
        </div>
      )}
    </div>
  );
};

export default ParticipationTimeline;
