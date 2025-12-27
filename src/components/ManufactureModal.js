export default function ManufacturerModal({ visible, onClose, details, loading }) {
    if (!visible) return null;
    const d = details[0] || {};
  
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl w-full max-w-xl p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500"
          >
            ✕
          </button>
  
          <h2 className="text-2xl font-bold mb-4">
            Manufacturer Details
          </h2>
  
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="space-y-2">
              <p><strong>Registered Name:</strong> {d.Mfr_Name}</p>
              <p><strong>Current Head:</strong> {d.PrincipalName} ({d.PrincipalTitle})</p>
              <p><strong>Address:</strong> {d.Address}</p>
              <p><strong>State:</strong> {d.State}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
  