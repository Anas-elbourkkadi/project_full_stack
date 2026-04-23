import Form from "./parties/form"
import Profile from "./parties/profile";
import { Routes, Route } from "react-router-dom";



const IndexHome = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Form />} />
                <Route path="/profile" element={<Profile />} />
            </Routes>
        </>
    )
}
export default IndexHome;