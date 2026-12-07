import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    function handleChange(e) {
        setUsername(e.target.value);
    }

    function handleSubmit(e) {
        e.preventDefault(); // Prevents the browser from refreshing the page on submit
        alert('Form Submitted successfully');
        localStorage.setItem("hmsuser", username);
        navigate("/");
    }

    return (
        <>
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Login</button>
            </form>
        </>
    );
}

export default Login;