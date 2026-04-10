import React from 'react';
import Swal from 'sweetalert2';
import { useAppContext } from '../../context/AppContext';

const TestReviewPanel = () => {
  const { adminTestAttempts, issueAchievementForAttempt } = useAppContext();

  const handleIssue = async (attempt) => {
    const { value: formValues } = await Swal.fire({
      title: 'Issue Achievement & Certificate',
      html: `
        <input id="swal-title" class="swal2-input" placeholder="Achievement title" value="${attempt.score >= 50 ? `${attempt.domainName} Excellence` : `${attempt.domainName} Result`}">
        <select id="swal-category" class="swal2-input">
          <option value="award">Award</option>
          <option value="recognition" selected>Recognition</option>
          <option value="participation">Participation</option>
        </select>
        <textarea id="swal-description" class="swal2-textarea" placeholder="Description">${attempt.studentName} completed ${attempt.domainName} assessment with ${attempt.score}%. Status: ${attempt.score >= 50 ? 'Passed' : 'Not Passed'}.</textarea>
      `,
      focusConfirm: false,
      showCancelButton: true,
      preConfirm: () => ({
        title: document.getElementById('swal-title').value,
        category: document.getElementById('swal-category').value,
        description: document.getElementById('swal-description').value
      })
    });

    if (!formValues) return;

    try {
      await issueAchievementForAttempt({
        attemptId: attempt.id,
        ...formValues
      });
      Swal.fire('Issued', 'Certificate emailed successfully to the student.', 'success');
    } catch (error) {
      Swal.fire('Error', error.message, 'error');
    }
  };

  return (
    <div className="student-list-container">
      <div className="list-header">
        <h2>Completed Domain Tests</h2>
        <p>Review student scores and issue achievements with certificate PDFs</p>
      </div>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Category</th>
              <th>Domain</th>
              <th>Score</th>
              <th>Status</th>
              <th>Certificate</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {adminTestAttempts.length > 0 ? (
              adminTestAttempts.map((attempt) => (
                <tr key={attempt.id}>
                  <td>
                    <strong>{attempt.studentName}</strong>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{attempt.rollNumber}</div>
                  </td>
                  <td>{attempt.categoryName}</td>
                  <td>{attempt.domainName}</td>
                  <td>{attempt.score}%</td>
                  <td>{attempt.score >= 50 ? 'Passed' : 'Not Passed'}</td>
                  <td>{attempt.certificateIssued ? 'Issued' : 'Pending'}</td>
                  <td>
                    <button
                      className="submit-btn"
                      type="button"
                      disabled={attempt.certificateIssued}
                      onClick={() => handleIssue(attempt)}
                    >
                      {attempt.certificateIssued ? 'Done' : 'Issue'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                  No completed assessments yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TestReviewPanel;
