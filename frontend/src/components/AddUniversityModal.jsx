import React, { useState } from 'react';
import { X, Building2, Users, AlertTriangle, Target } from 'lucide-react';

const AddUniversityModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    evaluated: '',
    risk_rate: '',
    students_in_alert: '',
    auc: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name: formData.name,
      evaluated: parseInt(formData.evaluated) || 0,
      risk_rate: parseFloat(formData.risk_rate) || 0,
      students_in_alert: parseInt(formData.students_in_alert) || 0,
      auc: parseFloat(formData.auc) || 0.900,
    });
    setFormData({ name: '', evaluated: '', risk_rate: '', students_in_alert: '', auc: '' });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="bg-white rounded-2xl w-full max-w-lg p-0 shadow-2xl relative z-10 overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Analizar Nueva Institución</h2>
            <p className="text-sm text-slate-500 mt-0.5">Ingresa los datos para comparar con el modelo base</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-2 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
              <Building2 size={16} className="text-blue-500"/>
              Nombre de la Institución
            </label>
            <input 
              type="text" 
              name="name" 
              required
              value={formData.name} 
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm bg-slate-50 focus:bg-white"
              placeholder="Ej: Universidad Central"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                <Users size={16} className="text-blue-500"/>
                Total Evaluados
              </label>
              <input 
                type="number" 
                name="evaluated" 
                required
                value={formData.evaluated} 
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none shadow-sm bg-slate-50 focus:bg-white"
                placeholder="Ej: 500"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                <AlertTriangle size={16} className="text-amber-500"/>
                En Alerta (Riesgo)
              </label>
              <input 
                type="number" 
                name="students_in_alert" 
                required
                value={formData.students_in_alert} 
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none shadow-sm bg-slate-50 focus:bg-white"
                placeholder="Ej: 150"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                <TrendingUp size={16} className="text-rose-500"/>
                Tasa de Riesgo (%)
              </label>
              <input 
                type="number" 
                step="0.1"
                name="risk_rate" 
                required
                value={formData.risk_rate} 
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none shadow-sm bg-slate-50 focus:bg-white"
                placeholder="Ej: 30.0"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                <Target size={16} className="text-emerald-500"/>
                AUC del Modelo
              </label>
              <input 
                type="number" 
                step="0.001"
                name="auc" 
                required
                value={formData.auc} 
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none shadow-sm bg-slate-50 focus:bg-white"
                placeholder="Ej: 0.915"
              />
            </div>
          </div>
          
          <div className="mt-8 pt-5 border-t border-slate-100 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 font-medium rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              Añadir y Comparar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Pequeño hack para usar un ícono que no importamos en la parte de arriba
import { TrendingUp } from 'lucide-react';

export default AddUniversityModal;
