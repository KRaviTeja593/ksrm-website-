import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const submit = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ ...form, id: Date.now() });
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/");
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e => setForm({...form, password:e.target.value})}/>
      <input placeholder="Phone" onChange={e => setForm({...form, phone:e.target.value})}/>
      <input placeholder="Address" onChange={e => setForm({...form, address:e.target.value})}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}

export default Signup;
