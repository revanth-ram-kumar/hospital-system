
import React, { useState, useEffect,useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './index.css';
import {HelloContext} from './App'

function Patients() {
    const [patients, setPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const details = useContext(HelloContext);

    async function getData() {
        try {
            let res = await axios.get(
                "https://doc-back.onrender.com/patients"
            );
            setPatients(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            console.log("Patients Data");
        }
    }

    useEffect(() => {
        getData();
    }, []);

    const filteredPatients = patients.filter((patient) =>
        (patient.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="patients-container">
            <div>
                <h1>Hostipal Management System</h1>
                <p>Hospital Name: {details.name}</p>
                <p>CEO: {details.CEO}</p>
                <p>Co-Founder: {details.Cofounder}</p>
           </div>
            <input
                className="patient-search"
                type="text"
                placeholder="Search Patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <h1>Patients</h1>

            {
                patients.length === 0 ? (
                    <h1>Patients Not Available</h1>
                ) : (
                    <>
                        <h1>Patients Information</h1>

                        <div id="patient-card">
                            {
                                filteredPatients.length === 0 ? (
                                    <h1>No Patient Found</h1>
                                ) : (
                                    filteredPatients.map((v) => (
                                        <div key={v.id}>
                                            <h2>Patient Name: {v.name}</h2>
                                            <h3>Patient Disease: {v.disease}</h3>
                                            <h5>Patient Gender: {v.gender}</h5>

                                            <Link to={`/patients/${v.id}`}>
                                                View Patient
                                            </Link>
                                        </div>
                                    ))
                                )
                            }
                        </div>
                    </>
                )
            }
        </div>
    );
}

export default Patients;
