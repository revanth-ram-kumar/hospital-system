
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './index.css';

function SinglePatient() {
    const [patient, setPatient] = useState({});
    const { id } = useParams();

    async function getPatient() {
        try {
            const res = await axios.get(
                `https://doc-back.onrender.com/patients/${id}`
            );

            setPatient(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            console.log('Patients Data');
        }
    }

    useEffect(() => {
        getPatient();
    }, [id]);

    return (
        <div className="single-patient-container">
            <h1>Patient Complete Info</h1>

            <div className="patient-info">
                <p><strong>Name:</strong> {patient.name}</p>
                <p><strong>Age:</strong> {patient.age}</p>
                <p><strong>Email:</strong> {patient.email}</p>
                <p>
                    <strong>Doctor Name:</strong> {patient.doctor?.name || 'Not Assigned'}
                </p>
            </div>
        </div>
    );
}

export default SinglePatient;
