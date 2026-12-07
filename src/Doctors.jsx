import React, { useState, useEffect } from 'react';
import axios from "axios";
import {Link} from 'react-router-dom'
function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({name: '', salary: '', gender: '', age: '', specialization: ''});

    function handleChange(e) {
        setFormData({...formData, [e.target.name]: e.target.value
        });
    }


    async function getData() {
        try {
            let res = await axios.get(`https://doc-back.onrender.com/doctors`);
            console.log(res.data);
            setDoctors(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            console.log("Doctors Data");
        }
    }

    async function handleSubmit(e) {
        try{
            let res = await axios.post(`https://doc-back.onrender.com/doctors`, formData);
            console.log(res.data);
            getData(); // Refresh the list of doctors after adding a new one
        } catch (error) {
            console.log(error);
        }finally {
            console.log("Doctor Added");
        }
    }

    async function handleDelete(id) {
        try {
            await axios.delete(`https://doc-back.onrender.com/doctors/${id}`);
            getData(); // Refresh the list of doctors after deleting
        } catch (error) {
            console.log(error);
        }finally {
            console.log("Doctor Deleted");
        }
    }

    useEffect(() => {
        getData();
    }, []);
    
    const filteredDoctors = doctors.filter((doctor) =>
        (doctor||"").name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter DoctorName" name="name" value={formData.name} onChange={handleChange}/>
            <input type="text" placeholder="Enter Salary" name="salary" value={formData.salary} onChange={handleChange}/>
            <input type="text" placeholder="Enter Gender" name="gender" value={formData.gender} onChange={handleChange}/>
            <input type="text" placeholder="Enter Age" name="age" value={formData.age} onChange={handleChange}/>
            <input type="text" placeholder="Enter Specialization" name="specialization" value={formData.specialization} onChange={handleChange}/>
            <button type="submit">Add Doctor</button>
        </form>
        <center>
            <input type="text" placeholder="Search Doctors..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </center>
            <h1>Doctors</h1>
            {
                doctors.length === 0 ? (
                    <h1>Doctors Not Available</h1>
                ) : (
                    <>
                        <h1>Doctors Information</h1>
                        <div id="card">
                            {
                                filteredDoctors.length === 0 ? (
                                    <h1>No Doctor Found</h1>
                                ) : (
                                    filteredDoctors.map((v, i) => (
                                        <div key={v.id}>
                                            <h2>Doctor Name: {v.name}</h2>
                                            <h3>Specialization: {v.specialization}</h3>
                                            <Link to={`/doctors/${v.id}`}>View Doctor</Link>
                                            <button onClick={() => handleDelete(v.id)}>Delete Doctor</button>
                                        </div>
                                    ))
                                )
                            }
                        </div>
                    </>
                )
            }
        </>
    );
}

export default Doctors;