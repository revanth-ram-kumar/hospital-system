import React from 'react';
import { Link } from 'react-router-dom';

import './index.css';

function Home() {
    const user = localStorage.getItem("hmsuser");

    return (
        <>
            <h1>Hospital Management System</h1>
            {
                user ? (
                    <h2>Welcome , {user}!</h2>
                ) : (
                    <h2>Welcome! Please log in to continue.</h2>
                )
            }

            <div>
                <Link to="/Doctors">
                    <button>View Doctors</button>
                </Link>
                <Link to="/Patients">
                    <button>View Patients</button>
                </Link>
                {
                    !user && (
                        <Link to="/Login">
                            <button>Login</button>
                        </Link>
                    )
                }
            </div>
        </>
    );
}

export default Home;