export default function ConfirmDialog({message, onConfirm, onCancel}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
            <div className="bg-white rounded-xl p-6">
                <p className="text-sm text-[#888780] mt-2">{message}</p>
                <div className="flex justify-end gap-3 mt-4">
                    <button onClick={onCancel} className="bg-gray-100 text-gray-700 text-sm font-medium rounded-xl px-4 py-2 cursor-pointer">Cancel</button>
                    <button onClick={onConfirm} className="bg-[#D85A30] text-white text-sm font-medium rounded-xl px-4 py-2 cursor-pointer">Confirm</button>
                </div>
            </div>
        </div>
    )
}