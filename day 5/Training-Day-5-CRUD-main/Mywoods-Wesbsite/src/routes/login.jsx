import { useState } from "react";
// import { useNavigate } from "react-router-dom";


const Login = () => {
    const [email, setEmail] = useState(null)
    const [password, setPassword] = useState(null)
//  const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const raw = {
                email: email,
                password: password,

            };

            const response = await fetch("https://mywoods-api.onrender.com/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();

            localStorage.setItem("token",result?.token)
            window.location.reload(true);
            // navigate("/");
            console.log(result);

        } catch (error) {
            console.error("Error:", error);
        }
    }

    return (
        <div className="login-page-container">
            <div className="login-card">
                <h2>Account Login</h2>
                <label>Email Address</label>
                <input 
                    type="text" 
                    placeholder="Enter your email" 
                    onChange={(e) => setEmail(e.target.value)} 
                />
                
                <label>Password</label>
                <input 
                    type="password" 
                    placeholder="Enter your password" 
                    onChange={(e) => setPassword(e.target.value)} 
                />
                
                <button onClick={() => handleLogin()}>Login</button>
            </div>
        </div>
    )
}

export default Login;