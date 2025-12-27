export default function VehicleTable({ data, onRowClick }) {
    function initials(name) {
      if (!name) return '';
      return name.split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();
    }
  
    function hashToColor(str) {
      let h = 0;
      for (let i = 0; i < (str || '').length; i++) {
        h = str.charCodeAt(i) + ((h << 5) - h);
      }
      const color = '#' + ((h >>> 0).toString(16).slice(-6).padStart(6, '0'));
      return color;
    }
  
    return (
      <div className="space-y-4">
        <div className="hidden md:block overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="max-h-[60vh] overflow-y-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Company</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Country</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Vehicle Type</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-16 text-center text-gray-400">No results found</td>
                  </tr>
                )}
                {data.map(row => {
                  const bg = hashToColor(row.Mfr_Name || row.MfrCommonName || '');
                  return (
                    <tr
                      key={row.Mfr_ID || row.ManufacturerId || row.MfrName}
                      onClick={() => onRowClick(row)}
                      className="cursor-pointer hover:bg-blue-50 transition"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div
                            className="flex items-center justify-center w-12 h-12 rounded-full text-white font-semibold"
                            style={{ backgroundColor: bg }}
                          >
                            {initials(row.Mfr_Name)}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{row.Mfr_Name}</div>
                            <div className="text-xs text-gray-500">{row.MfrCommonName || ''}</div>
                          </div>
                        </div>
                      </td>
  
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-700">{row.Country}</div>
                      </td>
  
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {(row._typeString || '').split(',').map((t, i) => {
                            const type = t.trim();
                            if (!type) return null;
                            const c = hashToColor(type + i);
                            return (
                              <span
                                key={type + i}
                                className="text-xs font-medium px-3 py-1 rounded-full text-white"
                                style={{ backgroundColor: c }}
                              >
                                {type}
                              </span>
                            );
                          })}
                        </div>
                      </td>
  
                      <td className="px-6 py-4 text-right">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
  
        <div className="md:hidden grid gap-3">
          {data.length === 0 && (
            <div className="py-12 text-center text-gray-400 bg-white rounded-xl shadow-sm">No results found</div>
          )}
          {data.map(row => {
            const bg = hashToColor(row.Mfr_Name || row.MfrCommonName || '');
            return (
              <div
                key={row.Mfr_ID || row.ManufacturerId || row.MfrName}
                onClick={() => onRowClick(row)}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white font-semibold shrink-0"
                    style={{ backgroundColor: bg }}
                  >
                    {initials(row.Mfr_Name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-gray-900">{row.Mfr_Name}</div>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="mt-1 text-xs text-gray-500">{row.Country}</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(row._typeString || '').split(',').map((t, i) => {
                        const type = t.trim();
                        if (!type) return null;
                        const c = hashToColor(type + i);
                        return (
                          <span
                            key={type + i}
                            className="text-xs font-medium px-2 py-1 rounded-full text-white"
                            style={{ backgroundColor: c }}
                          >
                            {type}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  