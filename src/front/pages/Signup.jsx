import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const Signup = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = () => {
        fetch(import.meta.env.VITE_BACKEND_URL + "/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.msg === "User created successfully") {
                navigate("/login")
            } else {
                alert(data.msg)
            }
        })
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow" style={{ width: "400px" }}>
                <h2 className="fw-bold mb-1">Create an account</h2>
                <p className="text-muted mb-4">Access your tasks, notes, and projects anytime.</p>
                <label className="fw-bold">Your email</label>
                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="email@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <label className="fw-bold">Password</label>
                <input
                    type="password"
                    className="form-control mb-4"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <button className="btn btn-primary w-100 mb-3" onClick={handleSubmit}>
                    Get Started
                </button>
                <p className="text-center text-muted">
                    Already have an account? <a href="/login">Login</a>
                </p>
            </div>
        </div>
    )
}