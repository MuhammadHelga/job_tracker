import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password_confirmation, setPasswordConfirmation] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await register(name, email, password, password_confirmation);
            navigate("/login");
        } catch (err) {
            console.log(err.response.data.errors);
            setError(err.response?.data?.message || "Gagal mendaftar");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F7F5] flex flex-col gap-5 items-center justify-center px-4 relative overflow-hidden">
            <div className="absolute top-10 left-10 w-20 h-14 sm:w-40 sm:h-28 bg-blue-100 rounded-lg -rotate-6"></div>
            <div className="absolute top-30 left-60 w-20 h-14 sm:w-40 sm:h-28 bg-pink-100 rounded-lg -rotate-6"></div>
            <div className="absolute bottom-10 right-10 w-20 h-14 sm:w-40 sm:h-28 bg-blue-100 rounded-lg -rotate-6"></div>
            <h1 className="text-5xl font-bold text-[#378ADD]"><span className="text-[#20242F]">Job</span>Tracker</h1>
            <div className="w-full max-w-md bg-[#ffffff] p-4 rounded-xl border border-[#F1F1F1] border-2">
                <form className="flex flex-col gap-4 w-full max-w-md" onSubmit={handleSubmit}>
                    {error && <p className="text-center text-red-500">{error}</p>}
                    <div className="flex flex-col">
                        <label className="text-[#20242F]" htmlFor="name">Name</label>
                        <input className="px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[#20242F]" htmlFor="email">Email</label>
                        <input className="px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[#20242F]" htmlFor="password">Password</label>
                        <input className="px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-[#20242F]" htmlFor="password_confirmation">Password Confirmation</label>
                        <input className="px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="password" id="password_confirmation" value={password_confirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required />
                    </div>
                    <button className="py-2 bg-[#20242F] text-[#ffffff] rounded-lg" type="submit" disabled={submitting}>{submitting ? "Loading..." : "Register"}</button>
                    <p className="text-center">Already have an account? <Link to="/login" className="text-[#378ADD] cursor-pointer hover:underline">Login</Link></p>
                </form>
            </div>
        </div>
    );
}