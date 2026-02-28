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
  const [rememberMe, setRememberMe] = useState(false);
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
    
    if (role === 'admin') {
      const adminRole = validateAdmin(email, password);
      if (adminRole) {
        setCurrentUser(getAdminData(adminRole));
        navigate('/admin');
        return;
      } else {
        alert('❌ Invalid admin credentials!');
        generateCaptcha();
        return;
      }
    }
    
    if (role === 'student') {
      const student = students.find(s => s.email === email && s.password === password);
      if (student) {
        setCurrentUser({ ...student, role: 'student' });
        navigate('/student');
        return;
      } else {
        alert('❌ Invalid student credentials!');
        generateCaptcha();
        return;
      }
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

      <div className="login-card">
        <div className="role-toggle">
          <button
            className={`role-btn ${role === 'student' ? 'active' : ''}`}
            onClick={() => setRole('student')}
          >
            Student
          </button>
          <button
            className={`role-btn ${role === 'admin' ? 'active' : ''}`}
            onClick={() => setRole('admin')}
          >
            Admin
          </button>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <button type="button" className="forgot-password">
              Forgot Password?
            </button>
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
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
