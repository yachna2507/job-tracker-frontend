import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    
     const [email, setEmail ] = useState("");
      const [password, setPassword] = useState("");
const navigate = useNavigate();

const handleLogin = async () => {
    try {
    const res = await 
    fetch   `${process.env.REACT_APP_API_URL}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                
                email,
                password
            })
        });
        const data = await res.json();
        console.log(data);

        if (data.success) {
            localStorage.setItem("name", data.user.name);
        localStorage.setItem("token", data.token);
            navigate("/dashboard");
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.log(error);
       
      alert("Server Error");
    }

};
return (
<div style={{ textAlign: "center", marginTop: "100px" }}>
    <h2>Job Tracker Login</h2>

    <input type="email" placeholder="Enter Email"
    value={email} onChange={(e) =>
        setEmail(e.target.value)}
        style={{ padding: "10px" }}
        />
        <br />
        <input type="password" placeholder="Enter Password"
    value={password} onChange={(e) =>
        setPassword(e.target.value)}
        style={{ padding: "10px", width: "250px", margin: "10px" }}
        />

        <br />

        <button onClick={handleLogin}
        style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer",
        }}
        >Login</button>
        <p className="text-center mt-3">
            Don't have an account?{""}
            <Link to="/register">Register</Link>
            
        </p>
</div>

);
}
export default Login;
