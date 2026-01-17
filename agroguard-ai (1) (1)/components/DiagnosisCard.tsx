import React, { useState } from 'react';
import { DiagnosisResponse, Language } from '../types';
import { TEXTS } from '../constants';
import { 
  AlertTriangle, 
  CheckCircle, 
  Leaf, 
  FlaskConical, 
  ShieldCheck, 
  Thermometer, 
  Activity,
  AlertOctagon,
  Home
} from 'lucide-react';

interface Props {
  data: DiagnosisResponse;
  lang: Language;
}

const DiagnosisCard: React.FC<Props> = ({ data, lang }) => {
  const [activeTab, setActiveTab] = useState<'organic' | 'chemical' | 'prevention' | 'home'>('organic');

  const isHealthy = data.health_status === 'healthy';
  const severityColor = data.severity === 'high' ? 'bg-red-100 text-red-700' : 
                        data.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700';

  const isRtl = lang === 'ar';

  if (!data.is_plant) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">{TEXTS.unknownPlant[lang]}</h3>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header Section */}
      <div className={`${isHealthy ? 'bg-agro-500' : 'bg-red-500'} p-6 text-white`}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="inline-block px-2 py-1 bg-white/20 rounded-md text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-sm">
              {data.crop_name}
            </span>
            <h2 className="text-3xl font-bold leading-tight">{data.disease_name}</h2>
          </div>
          <div className="flex flex-col items-end">
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-2 text-center min-w-[60px]">
              <span className="block text-xs opacity-80">{TEXTS.confidence[lang]}</span>
              <span className="font-bold text-lg">{data.confidence_score}%</span>
            </div>
          </div>
        </div>

        {!isHealthy && (
          <div className="flex gap-3 mt-4">
            <div className={`px-3 py-1 rounded-full text-sm font-bold bg-white/20 flex items-center gap-2`}>
              <Thermometer size={16} />
              <span>{TEXTS.severity[lang]}: <span className="uppercase">{data.severity}</span></span>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6">
        <p className="text-gray-600 leading-relaxed mb-6 text-lg">
          {data.description}
        </p>

        {/* Symptoms */}
        {data.symptoms && data.symptoms.length > 0 && (
          <div className="mb-8">
            <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-3 text-lg">
              <Activity className="text-agro-600" size={20} />
              {TEXTS.symptoms[lang]}
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.symptoms.map((symptom, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm">
                  {symptom}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Treatment Tabs */}
        <div className="bg-gray-50 rounded-2xl p-1 border border-gray-100 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
            <button
              onClick={() => setActiveTab('organic')}
              className={`py-2 px-1 rounded-xl text-sm font-bold transition-all flex flex-col items-center gap-1 sm:flex-row sm:justify-center
                ${activeTab === 'organic' ? 'bg-white shadow-sm text-agro-700' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Leaf size={18} />
              <span>{TEXTS.organic[lang]}</span>
            </button>
            <button
              onClick={() => setActiveTab('home')}
              className={`py-2 px-1 rounded-xl text-sm font-bold transition-all flex flex-col items-center gap-1 sm:flex-row sm:justify-center
                ${activeTab === 'home' ? 'bg-white shadow-sm text-orange-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Home size={18} />
              <span>{TEXTS.homeRemedies[lang]}</span>
            </button>
            <button
              onClick={() => setActiveTab('chemical')}
              className={`py-2 px-1 rounded-xl text-sm font-bold transition-all flex flex-col items-center gap-1 sm:flex-row sm:justify-center
                ${activeTab === 'chemical' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <FlaskConical size={18} />
              <span>{TEXTS.chemical[lang]}</span>
            </button>
            <button
              onClick={() => setActiveTab('prevention')}
              className={`py-2 px-1 rounded-xl text-sm font-bold transition-all flex flex-col items-center gap-1 sm:flex-row sm:justify-center
                ${activeTab === 'prevention' ? 'bg-white shadow-sm text-purple-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <ShieldCheck size={18} />
              <span>{TEXTS.prevention[lang]}</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'organic' && (
            <ul className="space-y-3">
              {data.treatments.organic.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-1 w-5 h-5 flex items-center justify-center rounded-full bg-agro-100 text-agro-600 text-xs font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
              {data.treatments.organic.length === 0 && <p className="text-gray-400 italic">No specific organic treatments listed.</p>}
            </ul>
          )}
          
          {activeTab === 'home' && (
            <ul className="space-y-3">
              {data.treatments.home_remedies?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-1 w-5 h-5 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
              {(!data.treatments.home_remedies || data.treatments.home_remedies.length === 0) && (
                <p className="text-gray-400 italic">No specific home remedies listed.</p>
              )}
            </ul>
          )}

          {activeTab === 'chemical' && (
            <div>
              {data.safety_warning && (
                <div className="mb-4 bg-orange-50 border border-orange-100 rounded-lg p-4 flex gap-3 text-orange-800">
                  <AlertOctagon className="flex-shrink-0 w-5 h-5 mt-0.5" />
                  <p className="text-sm font-medium">{data.safety_warning}</p>
                </div>
              )}
              <ul className="space-y-3">
                {data.treatments.chemical.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <span className="mt-1 w-5 h-5 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'prevention' && (
             <ul className="space-y-3">
             {data.treatments.prevention.map((item, idx) => (
               <li key={idx} className="flex items-start gap-3 text-gray-700">
                 <span className="mt-1 w-5 h-5 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 text-xs font-bold flex-shrink-0">
                   {idx + 1}
                 </span>
                 <span>{item}</span>
               </li>
             ))}
           </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiagnosisCard;