import { Link } from "react-router-dom"
import "./styles.css";


function Master() {
    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>
            <br></br>
            <h1>This is the main page u know!!!!</h1>
        </>
    )
}

export default Master