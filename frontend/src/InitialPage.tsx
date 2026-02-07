import { useNavigate } from "react-router-dom"

export default function InitialPage() {
    const navigate = useNavigate()
    return (
        <div className="flex flex-col">
            Choose a page
            <button onClick={() => navigate("/glass")}>Glass</button>
            <button onClick={() => navigate("/organic")}>Organic</button>
            <button onClick={() => navigate("/dark")}>Dark</button>
        </div>
    )
}