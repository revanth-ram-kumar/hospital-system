import React,{useContext} from 'react';
import { Link } from 'react-router-dom';
import {HelloContext} from './App'
import './index.css';

function Home(){
    const details=useContext(HelloContext)
    return(
        <div>
            <h1>Hostipal Management System</h1>
            <p>Hospital Name: {details.name}</p>
            <p>CEO: {details.CEO}</p>
            <p>Co-Founder: {details.Cofounder}</p>
        </div>
    )
}


/*function Home() {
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
}*/


export default Home;