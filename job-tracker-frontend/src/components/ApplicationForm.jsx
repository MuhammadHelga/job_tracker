import { useState, useEffect } from "react";

export default function ApplicationForm({ onClose, onSubmit, initialData }) {
    const [companyName, setCompanyName] = useState(initialData?.company_name || "");
    const [jobUrl, setJobUrl] = useState(initialData?.job_url || "");
    const [position, setPosition] = useState(initialData?.position || "");
    const [notes, setNotes] = useState(initialData?.notes || "");
    const [appliedAt, setAppliedAt] = useState(initialData?.applied_at || "");
    const [status, setStatus] = useState(initialData?.status || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            companyName,
            jobUrl,
            position,
            notes,
            appliedAt,
            status,
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="md:mx-auto mx-6 md:text-lg text-xs bg-white rounded-xl p-6 w-full max-w-md">
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <label htmlFor="companyName">Company Name</label>
                    <input className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="text" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
                    <label htmlFor="jobUrl">Job URL</label>
                    <input className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="text" placeholder="Job URL" value={jobUrl} onChange={(e) => setJobUrl(e.target.value)} />
                    <label htmlFor="position">Position</label>
                    <input className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="text" placeholder="Position" value={position} onChange={(e) => setPosition(e.target.value)} required />
                    <label htmlFor="notes">Notes</label>
                    <input className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="text" placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
                    <label htmlFor="appliedAt">Applied At</label>
                    <input className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" type="date" placeholder="Applied At" value={appliedAt} onChange={(e) => setAppliedAt(e.target.value)} required />
                    <label htmlFor="status">Status</label>
                    <select className="md:text-md text-sm px-2 py-2 outline-none bg-[#F7F7F5] rounded-lg focus:border-[#378ADD] focus:border-2 transition-all" value={status} onChange={(e) => setStatus(e.target.value)} required>
                        <option value="">Select Status</option>
                        <option value="applied">Applied</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <button className="py-2 bg-[#20242F] text-[#ffffff] rounded-lg" type="submit">Submit</button>
                    <button className="py-2 bg-[#FF6B6B] text-[#ffffff] rounded-lg" type="button" onClick={onClose}>Cancel</button>
                </form>
            </div>
        </div>
    );

}