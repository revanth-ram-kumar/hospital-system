
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './index.css';

function SingleDoctor() {
    const [Doctor, setDoctor] = useState({});
    const { id } = useParams();

    async function getDoctor() {
        try {
            const res = await axios.get(
                `https://doc-back.onrender.com/doctors/${id}`
            );

            setDoctor(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            console.log('Doctors Data');
        }
    }

    useEffect(() => {
        getDoctor();
    }, [id]);

    return (
        <div className="single-doctor-container">
            <h1>Doctor Complete Info</h1>

            <div className="doctor-info">
                <p><strong>Name:</strong> {Doctor.name}</p>
                <p><strong>Specialization:</strong> {Doctor.specialization}</p>
            </div>
        </div>
    );
}

export default SingleDoctor;
