import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import ParticipationTimeline from '../features/student/ParticipationTimeline';

const ParticipationPage = () => {
  const { currentUser, participationList } = useAppContext();
  const navigate = useNavigate();
  const myParticipations = participationList.filter(p => p.studentId === currentUser?.id);

  return (
    <div className="dashboard-container">
      <div className="main-content" style={{ marginLeft: 0, width: '100%' }}>
        <motion.header 
          className="dashboard-header"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="header-content">
            <div>
              <motion.h1>
                🎯 My Participations
              </motion.h1>
              <p>Track all your participation activities</p>
            </div>
            <motion.button
              onClick={() => navigate('/student')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '10px 20px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              ← Back to Dashboard
            </motion.button>
          </div>
        </motion.header>
        
        <div className="content-area">
          <ParticipationTimeline participations={myParticipations} />
        </div>
      </div>
    </div>
  );
};

export default ParticipationPage;
