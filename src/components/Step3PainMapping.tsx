import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

export default function Step3PainMapping() {
  const { t } = useTranslation()
  const { painZones, removePainZone, addPainZone, setStep } = useStore()
  const [showManual, setShowManual] = useState(false)
  const [manualRegion, setManualRegion] = useState('')
  const [manualDesc, setManualDesc] = useState('')
  const [manualIntensity, setManualIntensity] = useState(5)
  const [manualType, setManualType] = useState('sharp')

  const painTypes = ['sharp', 'dull_ache', 'throbbing', 'burning', 'radiating', 'tingling', 'pressure', 'cramp']

  const getColorForIntensity = (intensity: number) => {
    if (intensity >= 8) return '#dc2626'
    if (intensity >= 5) return '#f59e0b'
    if (intensity >= 3) return '#3b82f6'
    return '#10b981'
  }

  const getIntensityLabel = (intensity: number) => {
    if (intensity >= 8) return '🔴 Sharp/Severe'
    if (intensity >= 5) return '🟡 Mild/Moderate'
    if (intensity >= 3) return '🔵 Dull'
    return '🟢 Light'
  }

  const handleManualAdd = () => {
    if (!manualRegion) return
    addPainZone({
      id: Date.now().toString(),
      region: manualRegion,
      intensity: manualIntensity,
      type: manualType,
      description: manualDesc,
      color: getColorForIntensity(manualIntensity),
      timestamp: new Date().toISOString(),
    })
    setManualRegion('')
    setManualDesc('')
    setShowManual(false)
  }

  return (
    <div className="glass-card p-6" data-tour="pain-mapping">
      <h2 className="text-xl font-bold text-gray-800 mb-2">🎯 {t('marked_zones')}</h2>

      {/* Color legend */}
      <div className="flex gap-4 mb-6 text-sm">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-600"></span> Sharp (8-10)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500"></span> Mild (5-7)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Dull (3-4)</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> Light (1-2)</span>
      </div>

      {painZones.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-3">🫥</p>
          <p>{t('no_zones')}</p>
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {painZones.map((zone) => (
            <div
              key={zone.id}
              className="flex items-center justify-between p-4 rounded-xl border-l-4"
              style={{ borderColor: zone.color, background: `${zone.color}10` }}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: zone.color }}></span>
                  <span className="font-semibold text-gray-800">{t(zone.region) || zone.region}</span>
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {t(zone.type)} • {t('pain_intensity')}: {zone.intensity}/10 • {getIntensityLabel(zone.intensity)}
                </div>
                {zone.description && (
                  <p className="text-sm text-gray-600 mt-1 italic">"{zone.description}"</p>
                )}
              </div>
              <button
                onClick={() => removePainZone(zone.id)}
                className="text-red-400 hover:text-red-600 text-xl ml-3"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Manual add */}
      <button
        onClick={() => setShowManual(!showManual)}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-primary hover:text-primary transition mb-4"
      >
        ➕ {t('add_manual')}
      </button>

      {showManual && (
        <div className="bg-gray-50 rounded-xl p-5 mb-4 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">{t('region_name')}</label>
            <input
              className="input-field mt-1"
              value={manualRegion}
              onChange={(e) => setManualRegion(e.target.value)}
              placeholder={t('region_name')}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">{t('pain_intensity')}: {manualIntensity}/10</label>
            <input
              type="range" min="1" max="10"
              value={manualIntensity}
              onChange={(e) => setManualIntensity(Number(e.target.value))}
              className="w-full mt-1"
              style={{ accentColor: getColorForIntensity(manualIntensity) }}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">{t('pain_type')}</label>
            <div className="flex flex-wrap gap-2">
              {painTypes.map(pt => (
                <button
                  key={pt}
                  onClick={() => setManualType(pt)}
                  className={`text-sm py-1.5 px-3 rounded-lg transition ${
                    manualType === pt ? 'bg-primary text-white' : 'bg-white text-gray-600 border'
                  }`}
                >
                  {t(pt)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">{t('describe_pain')}</label>
            <textarea
              className="input-field mt-1 h-20 resize-none"
              value={manualDesc}
              onChange={(e) => setManualDesc(e.target.value)}
              placeholder={t('describe_pain')}
            />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowManual(false)} className="flex-1 py-2 bg-gray-200 rounded-xl">
              {t('cancel')}
            </button>
            <button onClick={handleManualAdd} className="flex-1 btn-primary">
              {t('save')}
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={() => setStep(2)} className="px-6 py-3 bg-gray-100 rounded-xl text-gray-600 font-medium">
          ← {t('back')}
        </button>
        <button onClick={() => setStep(4)} className="btn-primary">
          {t('next')} →
        </button>
      </div>
    </div>
  )
}
