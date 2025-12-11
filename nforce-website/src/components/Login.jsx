import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [isSubmit,setSubmit]=useState(false);
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmit(true);
      await login(email, password);
      setSubmit(false);
      navigate('/admin');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-500 flex flex-col justify-center items-center w-[300px] gap-6 mx-auto my-[50px] p-[75px] rounded-md">
      <div>
        <label className="text-white font-bold">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <label className="text-white font-bold">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <button type="submit" disabled={isSubmit} className="rounded-md bg-green-500 w-[100px] text-white font-bold px-[20px] py-[10px]">Login</button>
    </form>
  );
};

export default Login;
