import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ParticleBackground from '../components/ui/ParticleBackground';
import { validateAdmin, getAdminData } from '../config/adminConfig';
import '../styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('');
  const { setCurrentUser, students } = useAppContext();
  const navigate = useNavigate();

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(captcha);
    setCaptchaInput('');
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (captchaInput !== captchaCode) {
      alert('❌ Invalid captcha! Please try again.');
      generateCaptcha();
      return;
    }
    
    const adminRole = validateAdmin(email, password);
    if (adminRole) {
      setCurrentUser(getAdminData(adminRole));
      navigate('/admin');
      return;
    }
    
    const student = students.find(s => s.email === email && s.password === password);
    if (student) {
      setCurrentUser({ ...student, role: 'student' });
      navigate('/student');
    } else {
      alert('❌ Invalid email or password!');
      generateCaptcha();
    }
  };

  return (
    <div className="login-container">
      <ParticleBackground />
      
      <button
        className="back-home-btn"
        onClick={() => navigate('/')}
      >
        ← Back to Home
      </button>

      <div className="login-trophy">
        🏆
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="login-icon-group">
            <span>🏅</span>
            <span>🎓</span>
            <span>⭐</span>
          </div>
          <h1>Welcome Back!</h1>
          <p>Login to access your achievement portal</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>📧 Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>🔒 Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div className="form-group captcha-group">
            <label>🔐 Captcha Verification</label>
            <div className="captcha-container">
              <div className="captcha-display">
                <span className="captcha-text">{captchaCode}</span>
              </div>
              <button
                type="button"
                className="captcha-refresh"
                onClick={generateCaptcha}
                title="Refresh Captcha"
              >
                🔄
              </button>
            </div>
            <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="Enter the captcha above"
              required
              maxLength={6}
            />
          </div>
          
          <button type="submit" className="login-btn">
            <span>Login Now</span>
            <span>→</span>
          </button>
        </form>

        <div className="register-link">
          Don't have an account? 
          <button onClick={() => navigate('/register')}>Register here</button>
        </div>
        
        <div className="demo-credentials">
          <div className="demo-header">
            <span className="demo-icon">🔑</span>
            <strong>Demo Credentials</strong>
          </div>
          <div className="demo-list">
            <div className="demo-item">
              <span className="role-badge student-badge">Student</span>
              <span className="email">krishna@student.com</span>
              <span className="password-hint">• @123</span>
            </div>
            <div className="demo-item">
              <span className="role-badge student-badge">Student</span>
              <span className="email">crish@student.com</span>
              <span className="password-hint">• @456</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
