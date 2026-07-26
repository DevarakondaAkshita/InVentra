import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SupplierLogin.css";

function SupplierLogin() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function login(e) {

        e.preventDefault();

        // Save supplier details
        localStorage.setItem(
            "supplier",
            JSON.stringify({
                name: name,
                email: email,
            })
        );

        navigate("/dashboard");
    }

    return (

        <div className="login-container">

            <form className="login-box" onSubmit={login}>

                <h2>Staff Login</h2>

                <input
                    type="text"
                    placeholder="Enter Staff Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    );
}

export default SupplierLogin;