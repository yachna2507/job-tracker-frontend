
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Register () {
const navigate = useNavigate();
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");


const handleRegister = async () => {
    try {
        const res = await fetch(
               process.env.REACT_APP_API_URL 
            +"/auth/register",
                  {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            }),
        });

        const data = await res.json();
        
             if (res.ok) {
        alert("Registration Successful");
        navigate("/");
             } else {
                alert(data.message);
             }


    } catch (err) {
        console.log(err);
        alert("Registration Failed");
    }
};


    return (
        <div className="container mt-5">
            <div className="card shadow p-4 mx-auto"
            style={{ maxWidth: "450px" }} >
                <h2 className="text-center mb-4">Create Account</h2>
<input type="name" className="form-control mb-3" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />

<input type="email" className="form-control mb-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
<input type="password" className="form-control mb-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

<button className="btn btn-success w-100" onClick={handleRegister}>Register</button>
 <p className="text-center mt-3">Already have an account? { "" }
    <Link to="/">Login</Link>
 </p>

            </div>
        </div>
    );
} 
export default Register;
