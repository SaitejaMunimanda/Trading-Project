import React, {useState} from 'react';
import { registerUser } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';


export default function Register(){
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [email,setEmail] = useState('');
  const [error,setError] = useState('');
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();

  // Password strength check - minimum 6 characters
  function validatePassword(pwd){
    return pwd.length >= 6;
  }

  // Email validation - @gmail.com only
  function validateEmail(em){
    return em.toLowerCase().endsWith('@gmail.com');
  }

  // Real-time validation on field change
  function handlePasswordChange(val){
    setPassword(val);
  }

  async function submit(e){
    e.preventDefault();
    setError('');

    // Validate all fields
    const isPasswordValid = validatePassword(password);
    const isEmailValid = validateEmail(email);

    if(!isPasswordValid){
      setError('Password must be at least 6 characters');
      return;
    }
    if(!isEmailValid){
      setError('Email must end with @gmail.com');
      return;
    }

    setLoading(true);
    try{
      const payload = { username, password, email };
      const res = await registerUser(payload);
      // backend returns ApiResponse parsed in api.registerUser
      if(res && (res.status === true || res.status === 'true')){
        // registration successful
        navigate('/login');
        return;
      }
      // if backend returned object but status false, show message
      if(res && (res.message || res.error)){
        setError(res.message || res.error);
        return;
      }
      setError('Registration failed');
    }catch(err){
      console.error('Register error:', err);
      setError(err.message || 'Registration error');
    }finally{ setLoading(false) }
  }

  const isPasswordValid = password.length >= 6;
  const isEmailValid = email.toLowerCase().endsWith('@gmail.com');
  const canSubmit = isPasswordValid && isEmailValid && username;

  return (
  <div className="login-page">

    {/* LEFT IMAGE */}
    <div className="login-left">
      <div className="overlay">
        <h1>MRU Trading Platform</h1>
        <p>Create your account & start trading today</p>
      </div>
    </div>

    {/* RIGHT REGISTER FORM */}
    <div className="login-right">
      <div className="login-card">

        <h2 className="auth-title">Create an account</h2>

        <form className="auth-form" onSubmit={submit}>

          <label className="auth-label">Username</label>
          <input className="auth-input" required value={username} onChange={e=>setUsername(e.target.value)} placeholder="Your username" />

          <label className="auth-label">Email</label>
          <input className="auth-input" required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@gmail.com" />
          {email && !isEmailValid && (
            <div className="auth-error" style={{marginTop:4}}>Must end with @gmail.com</div>
          )}

          <label className="auth-label">Password</label>
          <input 
            className="auth-input" 
            required 
            type="password" 
            value={password} 
            onChange={e=>handlePasswordChange(e.target.value)}
            placeholder="At least 6 characters"
          />

          {password && isPasswordValid && (
            <div className="success-text">✓ Strong password</div>
          )}
          {password && !isPasswordValid && (
            <div className="auth-error">Password must be at least 6 characters</div>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button 
            className="login-btn"
            type="submit" 
            disabled={!canSubmit || loading}
          >
            {loading? 'Registering...' : 'Register'}
          </button>

        </form>

        <div className="switch-auth">
          Already have an account?
          <Link to="/login"> Login here</Link>
        </div>

      </div>
    </div>

  </div>
);

}
