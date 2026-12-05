import { Link, useNavigate } from "react-router-dom";
import { 
    FaHome,
    FaPlusCircle,
    FaBriefcase,
    FaSignOutAlt
} from "react-icons/fa";

function Navbar() {
    const navigate = useNavigate();
const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
}

    return (
        <nav className="navbar navbar-expand-1g navbar-dark bg-dark px-3">
            <span className="navbar-brand" to="/">
            Job Tracker
            </span>
            <div className="d-flex gap-2">
            <Link className="btn btn-primary" to="/dashboard">
            <FaHome />
            Dashboard
            </Link>
            <Link className="btn btn-success me-2" to="/add-job">
            <FaPlusCircle className="me-1" />
            Add Job
            </Link>
            <Link className="btn btn-info" to="/jobs">
            <FaBriefcase className="me-1" />
            Viewjobs
            </Link>
            <button onClick={handleLogout}
            className="btn btn-danger"
            >
                <FaSignOutAlt className="me-1" />
                Logout</button>
            </div>

        </nav>
    );
}

export default Navbar;