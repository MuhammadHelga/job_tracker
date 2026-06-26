import { useState, useEffect } from "react";
import apiAxios from "../api/axios";
import ApplicationForm from "../components/ApplicationForm";
import ConfirmDialog from "../components/ConfirmDialog";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Plus, LogOut, Search } from "lucide-react";

export default function Dashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingApp, setEditingApp] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [popLogout, setPopLogout] = useState(false);
    const [activeFilter, setActiveFilter] = useState("applied");

    const appliedJob = applications.filter(app => app.status === 'applied');
    const interviewJob = applications.filter(app => app.status === 'interview');
    const offerJob = applications.filter(app => app.status === 'offer');
    const rejectedJob = applications.filter(app => app.status === 'rejected');
    const statusConfig = [
        { key: 'applied', label: 'Applied', jobs: appliedJob, dotColor: '#378ADD', bgColor: '#E6F1FB' },
        { key: 'interview', label: 'Interview', jobs: interviewJob, dotColor: '#E57C23', bgColor: '#FEF3E8' },
        { key: 'offer', label: 'Offer', jobs: offerJob, dotColor: '#00A86B', bgColor: '#EAFAF1' },
        { key: 'rejected', label: 'Rejected', jobs: rejectedJob, dotColor: '#C73E1D', bgColor: '#FCE7E5' },
    ]

    const activeStatusData = statusConfig.find(status => status.key === activeFilter);

    const handleAddSubmit = async (formData) => {
        try {
            const response = await apiAxios.post('/applications', {
                company_name: formData.companyName,
                job_url: formData.jobUrl,
                position: formData.position,
                notes: formData.notes,
                applied_at: formData.appliedAt,
                status: formData.status,
            });
            setApplications([...applications, response.data.data]);
            setShowForm(false);
        } catch (error) {
            console.error('Error fetching applications:', error);
        }
    }

    const handleEditSubmit = async (formData) => {
        try {
            const response = await apiAxios.put(`/applications/${editingApp.id}`, {
                company_name: formData.companyName,
                job_url: formData.jobUrl,
                position: formData.position,
                notes: formData.notes,
                applied_at: formData.appliedAt,
                status: formData.status,
            });
            setApplications(applications.map(app => app.id === editingApp.id ? response.data.data : app));
            setEditingApp(null);
            setShowForm(false);
        } catch (error) {
            console.error('Error fetching applications:', error);
        }
    }

    const handleDelete = async (id) => {
        try {
            await apiAxios.delete(`/applications/${id}`);
            setApplications(applications.filter(application => application.id !== id));
        } catch (error) {
            console.error('Error fetching applications:', error);
        }
    }

    const fetchApplications = async (query = '') => {
        setLoading(true);

        try {
            const response = await apiAxios.get('/applications', { params: query ? { q: query } : {} });
            console.log(response.data.data);
            setApplications(response.data.data);
        } catch (error) {
            console.error('Error fetching applications:', error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    }

    if (loading) return <div>Loading...</div>;
    return (
        <div className="md:mx-auto mx-2 px-4 md:px-6 md:py-10 py-4">
            <div className="mb-6">
                <div className="flex justify-between items-center mb-3 sm:mb-0">
                    <div>
                        <h1 className="font-bold text-2xl md:text-3xl text-[#1a1a2e]">
                            Job<span className="text-[#378ADD]">Tracker</span>
                        </h1>
                        <p className="text-xs text-[#888780] mt-0.5">{applications.length} lamaran tercatat</p>
                    </div>
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            placeholder="Cari Perusahaan / Posisi"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    fetchApplications(searchQuery);
                                }
                            }}
                            className="hidden sm:block bg-white border border-[#e5e3da] rounded-xl px-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#378ADD]/30"
                        />
                        <button onClick={() => { setEditingApp(null); setShowForm(true); }} className="hidden sm:block bg-[#1a1a2e] text-white text-sm font-medium rounded-xl px-4 py-2.5 cursor-pointer">Add Application</button>
                        <button onClick={() => { setEditingApp(null); setShowForm(true); }} className="sm:hidden w-9 h-9 flex items-center justify-center bg-[#1a1a2e] text-white rounded-xl cursor-pointer text-lg"><Plus/></button>
                        {showForm && <ApplicationForm
                            initialData={editingApp}
                            onClose={() => { setEditingApp(null); setShowForm(false); }}
                            onSubmit={editingApp ? handleEditSubmit : handleAddSubmit}
                        />}
                        <button onClick={() => setPopLogout(true)} className="hidden sm:block bg-red-500 text-white text-sm font-medium rounded-xl px-4 py-2.5 cursor-pointer">Logout</button>
                        <button onClick={() => setPopLogout(true)} className="sm:hidden w-9 h-9 flex items-center justify-center bg-red-500 text-white rounded-xl cursor-pointer text-sm"><LogOut/></button>
                    </div>
                </div>
                <input
                    type="text"
                    placeholder="Cari Perusahaan / Posisi"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            fetchApplications(searchQuery);
                        }
                    }}
                    className="md:hidden text-xs sm:block bg-white border border-[#e5e3da] rounded-xl px-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#378ADD]/30"
                />
                {showForm && <ApplicationForm
                    initialData={editingApp}
                    onClose={() => { setEditingApp(null); setShowForm(false); }}
                    onSubmit={editingApp ? handleEditSubmit : handleAddSubmit}
                />}
            </div>
            <div className="sm:hidden flex gap-2 overflow-x-auto mb-4 pb-1">
                {statusConfig.map((status) => (
                    <button
                        key={status.key}
                        onClick={() => setActiveFilter(status.key)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer ${activeFilter === status.key
                            ? 'text-white'
                            : 'bg-white text-[#5F5E5A] border border-[#e5e3da]'
                            }`}
                        style={activeFilter === status.key ? { backgroundColor: status.dotColor } : {}}
                    >
                        {status.label} · {status.jobs.length}
                    </button>
                ))}
            </div>
            <div className="sm:hidden flex flex-col gap-2">
                {activeStatusData.jobs.map((application) => (
                    <div key={application.id} className="w-full px-2 py-2 rounded-xl" style={{
                        backgroundColor: activeStatusData.bgColor,
                    }}>
                        <div className="bg-white rounded-xl border-l-[3px] px-3 py-2.5" style={{ borderColor: activeStatusData.dotColor }}>
                            <p className="text-sm font-medium text-[#1a1a2e]">{application.company_name}</p>
                            <p className="text-xs text-[#888780] mt-0.5 mb-2">{application.position}</p>
                            <div className="flex items-center justify-between">
                                <p className="text-[11px] text-[#aaa9a1]">{application.applied_at}</p>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => { setEditingApp(application); setShowForm(true); }} className="text-xs text-[#378ADD] hover:underline cursor-pointer">Edit</button>
                                    <button onClick={() => setDeletingId(application.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer">Hapus</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {activeStatusData.jobs.length === 0 && (
                    <p className="text-xs text-[#aaa9a1] text-center py-6">Belum ada lamaran di status ini</p>
                )}
            </div>
            <div className="hidden sm:flex gap-5">
                <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-2.5 pl-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#378ADD]"></span>
                        <span className="text-sm font-medium text-[#1a1a2e]">Applied</span>
                        <span className="text-xs text-[#aaa9a1] ml-auto">{appliedJob.length}</span>
                    </div>
                    <div className="bg-[#E6F1FB] rounded-2xl p-2 min-h-[170px] flex flex-col gap-2">
                        {appliedJob.map((application) => (
                            <div key={application.id} className="bg-white rounded-xl border-l-[3px] border-[#378ADD] px-3 py-2.5">
                                <p className="text-sm font-medium text-[#1a1a2e]">{application.company_name}</p>
                                <p className="text-xs text-[#888780] mt-0.5 mb-2">{application.position}</p>
                                <p className="text-[11px] text-[#aaa9a1]">{application.applied_at}</p>
                                <div className="flex items-center justify-end gap-3 mt-2">
                                    <button onClick={() => { setEditingApp(application); setShowForm(true); }} className="text-xs text-[#378ADD] hover:underline cursor-pointer">Edit</button>
                                    <button onClick={() => setDeletingId(application.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer">Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-2.5 pl-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27]"></span>
                        <span className="text-sm font-medium text-[#1a1a2e]">Interview</span>
                        <span className="text-xs text-[#aaa9a1] ml-auto">{interviewJob.length}</span>
                    </div>
                    <div className="bg-[#FAEEDA] rounded-2xl p-2 min-h-[170px] flex flex-col gap-2">
                        {interviewJob.map((application) => (
                            <div key={application.id} className="bg-white rounded-xl border-l-[3px] border-[#EF9F27] px-3 py-2.5">
                                <p className="text-sm font-medium text-[#1a1a2e]">{application.company_name}</p>
                                <p className="text-xs text-[#888780] mt-0.5 mb-2">{application.position}</p>
                                <p className="text-[11px] text-[#aaa9a1]">{application.applied_at}</p>
                                <div className="flex items-center justify-end gap-3 mt-2">
                                    <button onClick={() => { setEditingApp(application); setShowForm(true); }} className="text-xs text-[#378ADD] hover:underline cursor-pointer">Edit</button>
                                    <button onClick={() => setDeletingId(application.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer">Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-2.5 pl-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75]"></span>
                        <span className="text-sm font-medium text-[#1a1a2e]">Offer</span>
                        <span className="text-xs text-[#aaa9a1] ml-auto">{offerJob.length}</span>
                    </div>
                    <div className="bg-[#E1F5EE] rounded-2xl p-2 min-h-[170px] flex flex-col gap-2">
                        {offerJob.map((application) => (
                            <div key={application.id} className="bg-white rounded-xl border-l-[3px] border-[#1D9E75] px-3 py-2.5">
                                <p className="text-sm font-medium text-[#1a1a2e]">{application.company_name}</p>
                                <p className="text-xs text-[#888780] mt-0.5 mb-2">{application.position}</p>
                                <p className="text-[11px] text-[#aaa9a1]">{application.applied_at}</p>
                                <div className="flex items-center justify-end gap-3 mt-2">
                                    <button onClick={() => { setEditingApp(application); setShowForm(true); }} className="text-xs text-[#378ADD] hover:underline cursor-pointer">Edit</button>
                                    <button onClick={() => setDeletingId(application.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer">Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-2.5 pl-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D85A30]"></span>
                        <span className="text-sm font-medium text-[#1a1a2e]">Rejected</span>
                        <span className="text-xs text-[#aaa9a1] ml-auto">{rejectedJob.length}</span>
                    </div>
                    <div className="bg-[#FAECE7] rounded-2xl p-2 min-h-[170px] flex flex-col gap-2">
                        {rejectedJob.map((application) => (
                            <div key={application.id} className="bg-white rounded-xl border-l-[3px] border-[#D85A30] px-3 py-2.5">
                                <p className="text-sm font-medium text-[#1a1a2e]">{application.company_name}</p>
                                <p className="text-xs text-[#888780] mt-0.5 mb-2">{application.position}</p>
                                <p className="text-[11px] text-[#aaa9a1]">{application.applied_at}</p>
                                <div className="flex items-center justify-end gap-3 mt-2">
                                    <button onClick={() => { setEditingApp(application); setShowForm(true); }} className="text-xs text-[#378ADD] hover:underline cursor-pointer">Edit</button>
                                    <button onClick={() => setDeletingId(application.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer">Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {deletingId && (
                <ConfirmDialog
                    message="Yakin ingin menghapus lamaran ini?"
                    onConfirm={() => {
                        handleDelete(deletingId);
                        setDeletingId(null);
                    }}
                    onCancel={() => setDeletingId(null)}
                />
            )}
            {popLogout && (
                <ConfirmDialog
                    message="Yakin ingin logout?"
                    onConfirm={handleLogout}
                    onCancel={() => setPopLogout(false)}
                />
            )}
        </div>
    );
}