import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import Swal from "sweetalert2";


function Viewjobs() {
    const [loading, setLoading] = useState(true);
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const navigate = useNavigate();

    useEffect(() => {
        fetchJobs();

    }, []);
const fetchJobs = async () => {
            const token = localStorage.getItem("token");
            setLoading(true);
           
            
    const res = await fetch("http://localhost:5000/api/jobs",  {
            headers: {
                Authorization: `Bearer ${token}`,
            },
});

    const data = await res.json();
    setJobs(data);

    setLoading(false);
};

const handleEdit = (job) => {
    localStorage.setItem("editjob", JSON.stringify(job));
    navigate("/add-job");
}
const deleteJob = async (id) => {
    
    
    const result = await Swal.fire({
        title: "Delete Job?",
        text: "You won't be able to recover this job!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Delete"

    });
    if (!result.isConfirmed) return;
    try {
const res =
    await fetch(`http://localhost:5000/api/jobs/${id}`,
        {
            method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            }
    );
    if (res.ok) {

    
        fetchJobs();
    toast.success("Job Deleted Successfully");
    } else {
        toast.error("Delete failed");
    }
} catch (err) {
    toast.error("Something went wrong");
}
};
const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/api/jobs/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        }
    );
    fetchJobs();
};
const filteredJobs = jobs.filter((job) => 
{
    const companyMatch = job.company
    .toLowerCase()
    .includes(search.toLowerCase());
    const statusMatch = 
    filter === "All" || job.status === filter;
    return companyMatch && statusMatch;
});

if (loading) {
            return <Loader />;
        }

return (
   <> 
    <Navbar />
    <div className="container mt-4">
    <div className="row mb-4">
        <div className="col-md-4">
            <div className="card shadow border-0 bg-success text-white">
        <div className="card-body">
        <h6>Total Jobs</h6>
        <h3>{jobs.length}</h3>
        </div>
        </div>
        </div>
        <div className="col-md-4">
            <div className="card shadow border-0 bg-success text-white">
                <div className="card-body">
                    <h6>Interview</h6>
                    <h3>{jobs.filter(j =>
                        j.status==="Interview").length}</h3>
                        </div>
                        </div>
                        </div>
                        <div className="col-md-4">
            <div className="card shadow border-0 bg-success text-white">
                <div className="card-body">
                    <h6>Offers</h6>
                    <h3>{jobs.filter(j => j.status==="Offer").length}</h3>
                    </div>
                    </div>
                    </div>
                    </div>

                    <div className="card shadow border-0 bg-success text-white">
                        <div className="card-body">
                            <div className="row mb-3">
                                <div className="col-md-6">
                    
<input type="text"
placeholder="Search Company"
value={search}
onChange={(e) =>
    setSearch(e.target.value)}
    />
    <select value={filter}
    onChange={(e) =>
        setFilter(e.target.value)}
        >
            <option>All</option>
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
        </select>
        </div>
        </div>

        

<table className="table table-hover">
    <thead className="table-dark">
        <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
    </thead>
<tbody>
    {filteredJobs.map((job) => (
        <tr key={job._id}>
            <td>{job.company}</td>
            <td>{job.role}</td>
            <td><select value={job.status}
            onChange={(e) => updateStatus(job._id,
                e.target.value)}
                style={{ background:
                    
                     job.status === "Offer"
                    ? "#198754" 
                   : job.status === "Applied"
                    ? "#0d6efd"
                    : job.status === "Interview"
                    ? "#ffc107"
                    : "#dc3545",
                   color : "white",
                  border: "none",
                  fontWeight: "bold"
                  
                }}
                >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                </select>
</td>
            <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleEdit(job)} style={{ marginRight: "10px" }}
                > Edit</button>
                <button className="btn btn-danger btn-sm"
            onClick={() => deleteJob(job._id)}
            >
                <i className="fas fa-trash"></i>Delete</button></td>
            
        </tr>
    ))}
</tbody>
</table>
</div>
</div>

</div>

    </>
);

}
export default Viewjobs;