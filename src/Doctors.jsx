
import React, { useState, useEffect, useMemo } from 'react';
import axios from "axios";
import { Link } from 'react-router-dom';
import './index.css';

function Doctors() {

    const [doctors, setDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        salary: '',
        gender: '',
        age: '',
        specialization: ''
    });

    const [editId, setEditId] = useState(null);

    // Handle input changes
    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    // Get doctors data
    async function getData() {
        try {
            let res = await axios.get(
                'https://doc-back.onrender.com/doctors'
            );

            console.log(res.data);
            setDoctors(res.data);

        } catch (error) {
            console.log(error);
        }
    }

    // Add and Update doctor
    async function handleSubmit(e) {

        e.preventDefault();

        try {

            if (editId !== null) {

                // Update doctor
                let res = await axios.put(
                    `https://doc-back.onrender.com/doctors/${editId}`,
                    formData
                );

                console.log(res.data);

            } else {

                // Add doctor
                let res = await axios.post(
                    'https://doc-back.onrender.com/doctors',
                    formData
                );

                console.log(res.data);
            }

            // Clear form
            setFormData({
                name: '',
                salary: '',
                gender: '',
                age: '',
                specialization: ''
            });

            // Reset edit ID
            setEditId(null);

            // Refresh doctors list
            getData();

        } catch (error) {
            console.log(error);
        }
    }

    // Delete doctor
    async function handleDelete(id) {
        try {

            await axios.delete(
                `https://doc-back.onrender.com/doctors/${id}`
            );

            getData();

        } catch (error) {
            console.log(error);
        }
    }

    // Edit doctor
    function handleEdit(doctor) {

         setFormData({
            name: '',
            salary: '',
            gender: '',
            age: '',
            specialization: ''
    });

        setEditId(doctor.id);
    }

    // Get data when page loads
    useEffect(() => {
        getData();
    }, []);

    // Search doctors
    const filteredDoctors = useMemo(() => {

        return doctors.filter((doctor) =>
            (doctor.name || '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

    }, [doctors, searchTerm]);

    return (
        <>

            <h1>Doctors Management</h1>

            {/* Doctor Form */}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Doctor Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId !== null ? 'Update Doctor' : 'Add Doctor'}
                </button>

            </form>

            <br />

            {/* Search */}

            <input
                className="search-input"
                type="text"
                placeholder="Search Doctors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* Display Doctors */}

            <h1>Doctors Information</h1>

            <div className="doctor-container">

                {doctors.length === 0 ? (

                    <h2>No Doctors Available</h2>

                ) : filteredDoctors.length === 0 ? (

                    <h2>No Doctor Found</h2>

                ) : (

                    filteredDoctors.map((v) => (

                        <div className="doctor-card" key={v.id}>

                            <h2>Doctor Name: {v.name}</h2>
                            <h3>Salary: {v.salary}</h3>
                            <h3>Gender: {v.gender}</h3>
                            <h3>Age: {v.age}</h3>
                            <h3>Specialization: {v.specialization}</h3>

                            <Link to={`/doctors/${v.id}`}>
                                View Doctor
                            </Link>

                            <br />

                            <button onClick={() => handleEdit(v)}>
                                Edit Doctor
                            </button>

                            <button onClick={() => handleDelete(v.id)}>
                                Delete Doctor
                            </button>

                        </div>

                    ))

                )}

            </div>
        </>
    );
}

export default Doctors;
