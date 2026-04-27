import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'
import { QRCodeSVG } from 'qrcode.react'

export default function Step5Report() {
  const { t } = useTranslation()
  const {
    vitals, setVital, painZones, patientName, age, gender,
    bloodGroup, knownConditions, currentMedications, allergies,
    chatMessages, reportGenerated, setReportGenerated, setStep,
  } = useStore()
  const [showQR, setShowQR] = useState(false)

  const generatePrediction = () => {
    const regions = painZones.map(z => z.region)
    const avgIntensity = painZones.length > 0
      ? painZones.reduce((a, z) => a + z.intensity, 0) / painZones.length
      : 0

    const predictions: string[] = []

    if (regions.includes('chest') && avgIntensity >= 7) {
      predictions.push('⚠️ High-intensity chest pain detected. Recommend cardiac evaluation (ECG, Troponin levels).')
    }
    if (regions.includes('head') && regions.includes('neck')) {
      predictions.push('🧠 Head and neck pain pattern suggests possible tension headache or cervical spondylosis.')
    }
    if (regions.includes('lower_back')) {
      predictions.push('🦴 Lower back pain pattern. Consider lumbar spine assessment. May indicate disc issues or muscular strain.')
    }
    if (regions.includes('abdomen')) {
      predictions.push('🫄 Abdominal pain noted. Recommend GI evaluation based on location and type.')
    }
    if (regions.some(r => r.includes('knee'))) {
      predictions.push('🦵 Knee pain detected. Consider orthopedic assessment for joint health.')
    }
    if (avgIntensity >= 8) {
      predictions.push('🔴 SEVERE pain levels detected. Immediate medical consultation recommended.')
    }
    if (predictions.length === 0) {
      predictions.push('✅ Pain patterns appear manageable. Continue monitoring and consult if symptoms persist.')
    }

    return predictions
  }

  const reportData = {
    patient: { name: patientName, age, gender, bloodGroup },
    medical: { knownConditions, currentMedications, allergies },
    painZones: painZones.map(z => ({
      region: z.region, intensity: z.intensity, type: z.type, description: z.description
    })),
    vitals,
    consultation: chatMessages.map(m => ({ role: m.role, text: m.text })),
    predictions: generatePrediction(),
    generatedAt: new Date().toISOString(),
  }

  const qrData = JSON.stringify({
    id: `PM-${Date.now()}`,
    patient: patientName,
    zones: painZones.length,
    generated: new Date().toLocaleDateString(),
  })

  const handleGenerate = () => {
    setReportGenerated(true)
  }

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `PulseMap_Report_${patientName || 'Patient'}_${new Date().toLocaleDateString()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6" data-tour="report">
      {/* Vitals */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">💓 {t('vitals')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {([
            { key: 'bp' as const, icon: '🩸', unit: 'mmHg', placeholder: '120/80' },
            { key: 'heartRate' as const, icon: '💗', unit: 'bpm', placeholder: '72' },
            { key: 'temperature' as const, icon: '🌡️', unit: '°F', placeholder: '98.6' },
            { key: 'spo2' as const, icon: '🫁', unit: '%', placeholder: '98' },
            { key: 'weight' as const, icon: '⚖️', unit: 'kg', placeholder: '70' },
            { key: 'height' as const, icon: '📏', unit: 'cm', placeholder: '170' },
          ]).map(({ key, icon, unit, placeholder }) => (
            <div key={key} className="bg-gray-50 rounded-xl p-4">
              <label className="text-sm text-gray-500 flex items-center gap-1">
                {icon} {t(key)}
              </label>
              <div className="flex items-center gap-2 mt-1">
                <input
                  className="input-field text-lg font-semibold"
                  value={vitals[key]}
                  onChange={(e) => setVital(key, e.target.value)}
                  placeholder={placeholder}
                />
                <span className="text-sm text-gray-400">{unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Prediction */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🧠 {t('ai_prediction')}</h2>
        <div className="space-y-3">
          {generatePrediction().map((pred, i) => (
            <div key={i} className="p-4 bg-blue-50 rounded-xl text-sm text-gray-700 border-l-4 border-blue-400">
              {pred}
            </div>
          ))}
        </div>
      </div>

      {/* Pain Timeline */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">📊 {t('pain_timeline')}</h2>
        {painZones.length > 0 ? (
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            {painZones.map((zone, i) => (
              <div key={zone.id} className="flex items-start gap-4 mb-4 ml-1">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs z-10"
                  style={{ background: zone.color }}>
                  {i + 1}
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl p-3">
                  <p className="font-medium text-gray-800">{t(zone.region) || zone.region}</p>
                  <p className="text-sm text-gray-500">{t(zone.type)} • Intensity: {zone.intensity}/10</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(zone.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-4">No pain history recorded</p>
        )}
      </div>

      {/* Generate & QR */}
      <div className="glass-card p-6">
        <div className="flex flex-wrap gap-3">
          <button onClick={handleGenerate} className="btn-primary flex-1">
            📋 {t('generate_report')}
          </button>
          <button onClick={() => setShowQR(true)} className="btn-secondary flex-1">
            📱 {t('scan_qr')}
          </button>
          {reportGenerated && (
            <button onClick={handleDownload} className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold flex-1">
              ⬇️ {t('download_report')}
            </button>
          )}
        </div>

        {reportGenerated && (
          <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200 text-green-700 text-sm">
            ✅ Report generated successfully! You can download it or share the QR code with your doctor.
          </div>
        )}
      </div>

      {/* QR Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center shadow-2xl">
            <h3 className="text-lg font-bold mb-4">{t('scan_qr')}</h3>
            <QRCodeSVG value={qrData} size={200} className="mx-auto" />
            <p className="text-sm text-gray-500 mt-4">Report ID: PM-{Date.now().toString().slice(-6)}</p>
            <button onClick={() => setShowQR(false)} className="mt-4 btn-primary">
              {t('close')}
            </button>
          </div>
        </div>
      )}

      {/* Video Call */}
      <div className="glass-card p-6">
        <button className="w-full py-4 bg-green-600 text-white rounded-xl font-semibold text-lg hover:bg-green-700 transition flex items-center justify-center gap-2">
          📹 {t('video_call')}
        </button>
        <p className="text-xs text-gray-400 text-center mt-2">Connect with available doctors via video consultation</p>
      </div>

      <div className="flex justify-between">
        <button onClick={() => setStep(4)} className="px-6 py-3 bg-gray-100 rounded-xl text-gray-600 font-medium">
          ← {t('back')}
        </button>
      </div>
    </div>
  )
}
