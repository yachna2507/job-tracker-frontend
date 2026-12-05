import { useState, useEffect} from "react";

import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

import { FaPlusCircle, FaBriefcase } from "react-icons/fa";
import { toast } from "react-toastify";


function AddJob() {
    const navigate = useNavigate();
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus]= useState("Applied");
    
    
        const editjob = JSON.parse(localStorage.getItem("editjob"));
        useEffect(() => {
        if (editjob) {
            setCompany(editjob.company);
            setRole(editjob.role);
            setStatus(editjob.status);
        }
    }, []);
    
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
if (editjob) {
        await fetch(process.env.REACT_APP_API_URL + "/jobs/update/" + editjob._id,{
            method:"PUT",
            headers: {
                "Content-Type" : "application/json",
                Authorization:`Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
                company,
                role,
                status,
            })
        });
       
        localStorage.removeItem("editjob");
         toast.success("Job Update Successfully");
        navigate("/jobs");
    } else {

        const token = localStorage.getItem("token");
const res = await fetch(process.env.REACT_APP_API_URL + "/jobs/add",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
            company,
            role,
            status
        }),
    });

       const data = await res.json();
       if (data.success) {


        toast.success("Job Added Successfully");
        navigate("/jobs");
       }
       }
    
    };
    
    return (
        <>
        <Navbar />
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
            <div className="card shadow border-0 rounded-4">
                <div className="card-header bg-primary text-white">
            <h3 className="fw-bold mb-2"><FaBriefcase /> Add New Job</h3>
            </div>
            <div className="card-body">
            <p className="text-muted mb-4">
                Track your job applications efficiently
            </p>
            

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Company Name</label>
                <input className="form-control" type="text"
                placeholder="Enter Company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                />
                </div>
                <div className="mb-3">
                    <label className="form-label">Job Role</label>
                <input className="form-control" type="text"
                placeholder="Enter Role"
                value={role}
                onChange={(e) =>
                    setRole(e.target.value)}
                    />
                    </div>
                    <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select className="form-select" value={status}
                    onChange={(e) => 
                        setStatus(e.target.value)}
>
    <option>Applied</option>
    <option>Interview</option>
    <option>Offer</option>
</select>
</div>

<button className="btn btn-primary w-100 py-2" type="submit"> <FaPlusCircle className="me-2" />{editjob ? "Update job" : "Add Job"}</button>
            </form>
        </div>
        </div>
        </div>
        </div>
        </div>
    </>
    );
}

export default AddJob;
