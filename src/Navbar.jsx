
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './index.css';

function Navbar() {
    const user = localStorage.getItem("hmsuser");
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem('hmsuser');
        navigate('/login');
    }

    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/Doctors">Doctors</Link>
            <Link to="/Patients">Patients</Link>

            {
                user ? (
                    <>
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                    <span>{user}</span>
                    </>
                ) : (
                    <Link to="/Login">Login</Link>
                )
            }

        </nav>
    );
}

export default Navbar;
