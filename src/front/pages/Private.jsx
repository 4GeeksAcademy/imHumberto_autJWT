import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export const Private = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const token = sessionStorage.getItem("token")
        if (!token) {
            navigate("/login")
        }
    }, [])

    return (
        <div className="container mt-5">
            <h1>Private Page</h1>
            <p>You are logged in!</p>
            <button 
                className="btn btn-danger"
                onClick={() => {
                    sessionStorage.removeItem("token")
                    navigate("/login")
                }}
            >
                Logout
            </button>
        </div>
    )
}