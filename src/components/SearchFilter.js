export default function SearchFilter({
    search,
    setSearch,
    types,
    selectedType,
    setSelectedType
  }) {
    return (
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2 4 4 8-8 4 4" />
              </svg>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-400">
                Vehicle Manufacturer Catalog
              </span>
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {types.length} types
              </span>
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Browse manufacturers and vehicle types — click any row to view details.
            </p>
          </div>
  
          <div className="flex gap-3 w-full md:w-auto">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or country"
              className="flex-1 md:w-96 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-300"
            />
  
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-300"
            >
              <option value="">All Vehicle Types</option>
              {types.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  }
  