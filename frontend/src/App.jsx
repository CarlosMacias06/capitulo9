import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import AddUniversityModal from './components/AddUniversityModal';
import axios from 'axios';
import { AlertCircle, PlusCircle, Activity } from 'lucide-react';

function App() {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUniversityStats, setNewUniversityStats] = useState(null);

  const fetchUniversities = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/universities');
      setUniversities(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('No se pudo conectar al servidor backend. Se muestran datos locales por defecto.');
      setLoading(false);
      // Fallback data for demonstration if backend is not running
      setUniversities([
        { id: 1, name: 'UPS Guayaquil', evaluated: 295, risk_rate: 18.7, students_in_alert: 342, auc: 0.934, is_baseline: true },
        { id: 2, name: 'Yachay Tech', evaluated: 150, risk_rate: 12.3, students_in_alert: 189, auc: 0.946, is_baseline: true },
        { id: 3, name: 'UTN Ibarra', evaluated: 310, risk_rate: 23.4, students_in_alert: 456, auc: 0.921, is_baseline: true },
        { id: 4, name: 'PUCE Quito', evaluated: 240, risk_rate: 15.9, students_in_alert: 260, auc: 0.939, is_baseline: true },
      ]);
    }
  };

  useEffect(() => {
    fetchUniversities();
  }, []);

  const handleAddUniversity = async (data) => {
    try {
      const response = await axios.post('http://localhost:8000/api/universities', data);
      setUniversities(prev => [...prev, response.data]);
      setNewUniversityStats(response.data);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving data:', err);
      // Fallback local append for demo if backend fails
      const localNewUni = { ...data, id: Date.now(), is_baseline: false };
      setUniversities(prev => [...prev, localNewUni]);
      setNewUniversityStats(localNewUni);
      setIsModalOpen(false);
    }
  };

  const handleDeleteUniversity = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/universities/${id}`);
      setUniversities(prev => prev.filter(u => u.id !== id));
      if (newUniversityStats && newUniversityStats.id === id) {
        setNewUniversityStats(null);
      }
    } catch (err) {
      console.error('Error deleting data:', err);
      // Fallback local delete
      setUniversities(prev => prev.filter(u => u.id !== id));
      if (newUniversityStats && newUniversityStats.id === id) {
        setNewUniversityStats(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Header Premium */}
      <header className="hero text-white pt-12 pb-24 px-6 shadow-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center z-10 relative">
          <div>
            <div className="flex items-center gap-3 mb-2 opacity-90 text-blue-200 text-sm font-semibold tracking-wider uppercase">
              <Activity size={18} />
              <span>Análisis Predictivo</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Sistema de Alerta Temprana
            </h1>
            <p className="mt-4 text-xl text-slate-300 font-light">
              Detección de Riesgo de Deserción Universitaria
            </p>
          </div>
          <div className="mt-6 md:mt-0 bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-xl text-center shadow-lg">
            <p className="text-sm text-slate-300 mb-1 uppercase tracking-wide font-semibold">Motor Predictivo</p>
            <p className="text-2xl font-bold text-blue-400">XGBoost v2.1</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 pb-16">
        
        {/* Toolbar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-8 flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            Sistema Activo
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-5 rounded-lg shadow-sm transition-all hover:shadow focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <PlusCircle size={18} />
            Nueva Universidad
          </button>
        </div>

        {error && (
          <div className="mb-8 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl shadow-sm flex items-start gap-3">
            <AlertCircle size={20} className="mt-0.5 text-amber-600" />
            <span className="block text-sm">{error}</span>
          </div>
        )}

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-slate-500">Analizando datos...</p>
          </div>
        ) : (
          <Dashboard universities={universities} newUniversity={newUniversityStats} onDelete={handleDeleteUniversity} />
        )}
      </main>

      {/* Modal */}
      <AddUniversityModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddUniversity} 
      />
    </div>
  );
}

export default App;
