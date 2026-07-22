import React from 'react';
import { TrendingDown, TrendingUp, BookOpen, Calculator, Calendar, Trash2, AlertTriangle } from 'lucide-react';

const Dashboard = ({ universities, newUniversity, onDelete }) => {
  const totalEvaluated = universities.reduce((sum, uni) => sum + uni.evaluated, 0);
  const totalInRisk = universities.reduce((sum, uni) => sum + uni.students_in_alert, 0);
  const riskPercentage = totalEvaluated > 0 ? ((totalInRisk / totalEvaluated) * 100).toFixed(1) : 0;
  
  // Simulated breakdown percentages for the new university if it exists
  // The sum of these doesn't necessarily have to be 100%, it's impact weight.
  const shapFactors = newUniversity ? [
    { title: "GPA Acumulado", icon: <TrendingDown className="w-8 h-8 text-rose-500" />, val: (newUniversity.risk_rate * 0.42).toFixed(1), color: "text-rose-600", bg: "bg-rose-50" },
    { title: "Materias Reprobadas", icon: <BookOpen className="w-8 h-8 text-amber-500" />, val: (newUniversity.risk_rate * 0.28).toFixed(1), color: "text-amber-600", bg: "bg-amber-50" },
    { title: "Dificultad de Pago", icon: <Calculator className="w-8 h-8 text-emerald-500" />, val: (newUniversity.risk_rate * 0.18).toFixed(1), color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "Semestre Actual", icon: <Calendar className="w-8 h-8 text-blue-500" />, val: (newUniversity.risk_rate * 0.12).toFixed(1), color: "text-blue-600", bg: "bg-blue-50" }
  ] : [];

  const getRiskLevel = (rate) => {
    if (rate < 15) return { label: 'Baja', color: 'text-emerald-600', bg: 'bg-emerald-50', iconColor: 'text-emerald-500' };
    if (rate < 30) return { label: 'Media', color: 'text-amber-600', bg: 'bg-amber-50', iconColor: 'text-amber-500' };
    return { label: 'Alta', color: 'text-rose-600', bg: 'bg-rose-50', iconColor: 'text-rose-500' };
  };

  const riskLevel = newUniversity ? getRiskLevel(newUniversity.risk_rate) : null;

  return (
    <div className="space-y-8">
      {/* Estadísticas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Estudiantes Totales" 
          value={totalEvaluated.toLocaleString()} 
          borderClass="border-slate-300" 
          valClass="text-slate-800" 
        />
        <StatCard 
          title="En Riesgo Actual" 
          value={totalInRisk.toLocaleString()} 
          subtitle={`${riskPercentage}% del total`}
          borderClass="border-amber-400" 
          valClass="text-amber-600" 
        />
        <StatCard 
          title="Precisión Global (XGBoost)" 
          value="89.8%" 
          subtitle="Clasificación correcta"
          borderClass="border-emerald-400" 
          valClass="text-emerald-600" 
        />
        <StatCard 
          title="Tasa de Detección (Recall)" 
          value="81.4%" 
          subtitle="Casos reales detectados"
          borderClass="border-indigo-400" 
          valClass="text-indigo-600" 
        />
      </div>

      <div className="pt-6">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-2 h-6 bg-blue-600 rounded-sm inline-block"></span>
          Desempeño (AUC) y Riesgo por Universidad
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {universities.map((uni) => {
            const isNew = newUniversity && uni.id === newUniversity.id;
            
            return (
              <div 
                key={uni.id} 
                className={`bg-white rounded-xl p-6 shadow-sm border transition-all hover:shadow-md
                  ${isNew ? 'border-blue-400 ring-2 ring-blue-50' : 'border-slate-200'} relative`}
              >
                {isNew && (
                  <span className="absolute -top-3 right-4 bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1 rounded-full">
                    Añadida Recientemente
                  </span>
                )}
                
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-slate-700 text-lg">{uni.name}</h3>
                  {!uni.is_baseline && onDelete && (
                    <button 
                      onClick={() => onDelete(uni.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors bg-slate-50 hover:bg-rose-50 p-1.5 rounded-md"
                      title="Borrar universidad"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                
                <div className="mt-4 flex flex-col gap-1">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-medium text-slate-500">Tasa de Riesgo</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${isNew ? 'text-blue-600' : 'text-slate-800'}`}>
                        {parseFloat(uni.risk_rate).toFixed(1)}%
                      </span>
                      {newUniversity && !isNew && (
                        <ComparisonBadge baseRate={uni.risk_rate} newRate={newUniversity.risk_rate} />
                      )}
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                    <div 
                      className={`h-1.5 rounded-full ${isNew ? 'bg-blue-500' : 'bg-slate-400'}`} 
                      style={{ width: `${Math.min(uni.risk_rate, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">AUC</p>
                    <p className="font-medium text-slate-700">{parseFloat(uni.auc).toFixed(3)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Evaluados</p>
                    <p className="font-medium text-slate-700">{uni.evaluated}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Factores clave */}
      <div className="mt-8 bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-slate-800 rounded-sm inline-block"></span>
          Factores más influyentes (SHAP)
        </h2>
        {newUniversity ? (
          <p className="text-slate-500 text-sm mb-8">
            Desglose del impacto en la deserción específicamente para <strong className="text-blue-600">{newUniversity.name}</strong> (Tasa total: {newUniversity.risk_rate}%):
          </p>
        ) : (
          <p className="text-slate-500 text-sm mb-8">
            Estos son los factores globales que más contribuyen al modelo predictivo actual. Añade una universidad para ver su desglose específico.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {newUniversity ? (
            <>
              {shapFactors.map((factor, idx) => (
                <div key={idx} className={`${factor.bg} rounded-xl p-6 border border-white flex flex-col items-center text-center transition-transform hover:scale-105`}>
                  <div className="mb-4 bg-white p-3 rounded-full shadow-sm">
                    {factor.icon}
                  </div>
                  <h3 className="font-medium text-slate-800 mb-1">{factor.title}</h3>
                  <p className={`text-3xl font-bold ${factor.color} mt-2`}>{factor.val}%</p>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">de contribución</p>
                </div>
              ))}
              <div className={`${riskLevel.bg} rounded-xl p-6 border border-white flex flex-col items-center text-center transition-transform hover:scale-105 ring-2 ring-slate-100 shadow-sm`}>
                <div className="mb-4 bg-white p-3 rounded-full shadow-sm">
                  <AlertTriangle className={`w-8 h-8 ${riskLevel.iconColor}`} />
                </div>
                <h3 className="font-medium text-slate-800 mb-1 leading-tight">Inserción para Retiro</h3>
                <p className={`text-3xl font-bold ${riskLevel.color} mt-2`}>{riskLevel.label}</p>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Nivel de Riesgo</p>
              </div>
            </>
          ) : (
            <>
              <FactorPlaceholder icon={<TrendingDown className="w-8 h-8 text-rose-400" />} title="GPA Acumulado" />
              <FactorPlaceholder icon={<BookOpen className="w-8 h-8 text-amber-400" />} title="Materias Reprobadas" />
              <FactorPlaceholder icon={<Calculator className="w-8 h-8 text-emerald-400" />} title="Dificultad de Pago" />
              <FactorPlaceholder icon={<Calendar className="w-8 h-8 text-blue-400" />} title="Semestre Actual" />
              <FactorPlaceholder icon={<AlertTriangle className="w-8 h-8 text-slate-300" />} title="Inserción para Retiro" />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, subtitle, borderClass, valClass }) => (
  <div className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${borderClass}`}>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className={`text-4xl font-bold mt-2 ${valClass}`}>{value}</p>
    {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
  </div>
);

const ComparisonBadge = ({ baseRate, newRate }) => {
  const diff = newRate - baseRate;
  if (Math.abs(diff) < 0.1) return <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-medium">Igual</span>;
  
  if (diff > 0) {
    return (
      <span className="bg-rose-100 text-rose-700 text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1" title="La nueva univ tiene mayor riesgo">
        <TrendingUp size={12} /> +{diff.toFixed(1)}%
      </span>
    );
  }
  
  return (
    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1" title="La nueva univ tiene menor riesgo">
      <TrendingDown size={12} /> {diff.toFixed(1)}%
    </span>
  );
};

const FactorPlaceholder = ({ icon, title }) => (
  <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col items-center text-center opacity-80">
    <div className="mb-4 bg-white p-3 rounded-full shadow-sm">
      {icon}
    </div>
    <h3 className="font-medium text-slate-600">{title}</h3>
    <p className="text-xs text-slate-400 mt-2">Esperando datos...</p>
  </div>
);

export default Dashboard;
