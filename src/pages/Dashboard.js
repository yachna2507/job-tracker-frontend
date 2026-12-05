import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";


function Dashboard() {

const name = localStorage.getItem("name");
    const [jobs, setJobs] = useState([]);
    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        const token = localStorage.getItem("token");
        const res = await
        fetch (process.env.REACT_APP_API_URL + "/jobs", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await res.json();
        setJobs(data);
        
    };

    const totalApplications = jobs.length;
    const interviews = jobs.filter(
        (job) => job.status === "Interview"
    ).length;

    const offers = jobs.filter(
        (job) => job.status === "Offer"
    ).length;



    
    
    return (
        <>
        <Navbar />
        <div className="card shadow border-0 mb-4">
            <div className="card-body">
            <h2>Welcome { name }</h2>
            <p className="text-muted">
                Track and manage your job applications efficiently.
            </p>
            </div>
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h4>Hello, { name }</h4>
                    <p>Keep tracking your applications and land your dream job.</p>
                </div>
            </div>
<h3>Quick Stats</h3>

            <div className="row mt-3">
                <div className="col-md-3">
                    <div className="card shadow border-0 bg-primary text-white">
                        <div className="card-body">
                
                <h6>Total Jobs</h6>
                <h2>{totalApplications}</h2>
                </div>
                </div>
                
                </div>
 <div className="col-md-3">
                    <div className="card shadow border-0 bg-warning text-dark">
                        <div className="card-body">
                <h6>Interviews</h6><h2>{interviews}</h2>
                </div>
                </div>
                </div>
                 <div className="col-md-3">
                    <div className="card shadow border-0 bg-success text-white">
                        <div className="card-body">
                <h6>Offers</h6>
                 <h2>{offers}</h2>
            </div>
        </div>
        </div>
                 <div className="col-md-3">
                    <div className="card shadow border-0 bg-info text-white">
                        <div className="card-body">
                            <h6>Success Rate</h6>
                            <h2>{totalApplications
                            ? Math.round((offers/
                                totalApplications)*100)
                                : 0}
                                %
                                </h2>

</div>
</div>
        </div>
        </div>
        </div>
        
<div className="card shadow border-0 mt-4">
    <div className="card-body">
        <h4 className="mb-3">Recent Applications</h4>
        <table className="table table-stripped table-hover">
            <thead>
                <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {jobs && jobs.length > 0 ? (
                    jobs.slice(0, 5).map((job) => (
                        <tr key={job._id}>
                            <td>{job.company}</td>
                            <td>{job.role}</td>
                            <td>{job.status}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="3" className="text-center">No jobs found</td>
                    </tr>
                
                )}
            </tbody>
        </table>
    </div>
</div>
<div className="card shadow-sm mt-4">
    <div className="card-body">
        <h5>Recent Activity</h5>
        <ul className="list-group">
            <li className="list-group">
                Applied to Google - Backend Developer
            </li>
            <li className="list-group-item">
                Offer received from Google
            </li>
        </ul>
    </div>
</div>
        </>
    );
}
export default Dashboard;
