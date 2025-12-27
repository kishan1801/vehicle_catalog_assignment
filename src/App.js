import React, { useEffect, useMemo, useState } from 'react';
import { fetchManufacturers, fetchManufacturerDetails } from './api';
import SearchFilter from './components/SearchFilter';
import VehicleTable from './components/VechicleTable';
import ManufacturerModal from './components/ManufactureModal';

function normalizeManufacturer(raw) {
  const name = raw.Mfr_Name || raw.MfrCommonName || raw.Name || '';
  const country = raw.Country || raw.CountryName || '';
  let types = [];

  if (Array.isArray(raw.VehicleTypes)) {
    types = raw.VehicleTypes.map(t => t.Name).filter(Boolean);
  }

  return {
    ...raw,
    Mfr_Name: name,
    Country: country,
    _typeString: types.join(', ')
  };
}

export default function App() {
  const [manufacturers, setManufacturers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDetails, setModalDetails] = useState([]);
  const [modalLoading, setModalLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      const raw = await fetchManufacturers(3);
      const data = raw
        .map(normalizeManufacturer)
        .filter(r => r.Mfr_Name && r.Country && r._typeString);
      setManufacturers(data);
      setLoading(false);
    }
    load();
  }, []);

  const uniqueTypes = useMemo(() => {
    const s = new Set();
    manufacturers.forEach(m =>
      m._typeString.split(',').forEach(t => t && s.add(t.trim()))
    );
    return [...s];
  }, [manufacturers]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return manufacturers.filter(m => {
      if (selectedType && !m._typeString.includes(selectedType)) return false;
      if (!q) return true;
      return (
        m.Mfr_Name.toLowerCase().includes(q) ||
        m.Country.toLowerCase().includes(q)
      );
    });
  }, [manufacturers, search, selectedType]);

  async function handleRowClick(row) {
    setModalOpen(true);
    setModalLoading(true);
    const details = await fetchManufacturerDetails(row.Mfr_ID);
    setModalDetails(details);
    setModalLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <SearchFilter
          search={search}
          setSearch={setSearch}
          types={uniqueTypes}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
        />

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading...</div>
        ) : (
          <VehicleTable data={filtered} onRowClick={handleRowClick} />
        )}

        <ManufacturerModal
          visible={modalOpen}
          onClose={() => setModalOpen(false)}
          details={modalDetails}
          loading={modalLoading}
        />
      </div>
    </div>
  );
}
