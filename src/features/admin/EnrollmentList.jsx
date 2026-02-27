import React from 'react';
import { useAppContext } from '../../context/AppContext';

const EnrollmentList = () => {
  const { enrollmentList, students } = useAppContext();

  return (
    <div className="student-list-container">
      <div className="list-header">
        <h2>📋 Student Enrollments</h2>
        <p>View all student activity enrollments</p>
      </div>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Activity Name</th>
              <th>Status</th>
              <th>Enrolled Date</th>
            </tr>
          </thead>
          <tbody>
            {enrollmentList.length > 0 ? (
              enrollmentList.map(enrollment => (
                <tr key={enrollment.id}>
                  <td><strong>{enrollment.studentName}</strong></td>
                  <td>{enrollment.activityName}</td>
                  <td>
                    <span className="count-badge" style={{ background: '#10b981' }}>
                      {enrollment.status}
                    </span>
                  </td>
                  <td>{new Date(enrollment.enrolledDate).toLocaleDateString('en-IN')}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  No enrollments yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnrollmentList;
