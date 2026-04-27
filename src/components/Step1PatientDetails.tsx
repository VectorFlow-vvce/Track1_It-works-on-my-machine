import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

export default function Step1PatientDetails() {
  const { t } = useTranslation()
  const store = useStore()
  const [fetching, setFetching] = useState(false)
  const [fetched, setFetched] = useState(false)

  const fetchAyushRecords = () => {
    if (!store.ayushId) return
    setFetching(true)
    setTimeout(() => {
      store.setPatientField('knownConditions', 'Type 2 Diabetes, Hypertension')
      store.setPatientField('currentMedications', 'Metformin 500mg, Amlodipine 5mg')
      store.setPatientField('allergies', 'Penicillin')
      store.setPatientField('previousPain', 'Chronic lower back pain since 2022')
      setFetching(false)
      setFetched(true)
    }, 2000)
  }

  return (
    <div className="glass-card p-8" data-tour="patient-details">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">🏥 {t('welcome')}</h2>
        <p className="text-gray-500 mt-1">{t('welcome_desc')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('name')}</label>
          <input
            className="input-field"
            value={store.patientName}
            onChange={(e) => store.setPatientField('patientName', e.target.value)}
            placeholder={t('name')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('age')}</label>
          <input
            className="input-field"
            type="number"
            value={store.age}
            onChange={(e) => store.setPatientField('age', e.target.value)}
            placeholder={t('age')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('gender')}</label>
          <div className="flex gap-3">
            {(['male', 'female', 'other'] as const).map((g) => (
              <button
                key={g}
                onClick={() => store.setGender(g)}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  store.gender === g
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {g === 'male' ? '👨' : g === 'female' ? '👩' : '🧑'} {t(g)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('blood_group')}</label>
          <select
            className="input-field"
            value={store.bloodGroup}
            onChange={(e) => store.setPatientField('bloodGroup', e.target.value)}
          >
            <option value="">--</option>
            {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('ayush_id')}</label>
          <div className="flex gap-3">
            <input
              className="input-field flex-1"
              value={store.ayushId}
              onChange={(e) => store.setPatientField('ayushId', e.target.value)}
              placeholder="ABHA-XXXX-XXXX-XXXX"
            />
            <button
              onClick={fetchAyushRecords}
              disabled={fetching || !store.ayushId}
              className="btn-secondary whitespace-nowrap disabled:opacity-50"
            >
              {fetching ? '⏳' : '📥'} {t('fetch_records')}
            </button>
          </div>
          {fetching && <p className="text-sm text-purple-600 mt-2 animate-pulse">{t('fetching')}</p>}
          {fetched && <p className="text-sm text-green-600 mt-2">✅ {t('records_loaded')}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('known_conditions')}</label>
          <input
            className="input-field"
            value={store.knownConditions}
            onChange={(e) => store.setPatientField('knownConditions', e.target.value)}
            placeholder={t('known_conditions')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('current_medications')}</label>
          <input
            className="input-field"
            value={store.currentMedications}
            onChange={(e) => store.setPatientField('currentMedications', e.target.value)}
            placeholder={t('current_medications')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('allergies')}</label>
          <input
            className="input-field"
            value={store.allergies}
            onChange={(e) => store.setPatientField('allergies', e.target.value)}
            placeholder={t('allergies')}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">{t('previous_pain')}</label>
          <textarea
            className="input-field h-24 resize-none"
            value={store.previousPain}
            onChange={(e) => store.setPatientField('previousPain', e.target.value)}
            placeholder={t('previous_pain')}
          />
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button onClick={() => store.setStep(2)} className="btn-primary">
          {t('next')} →
        </button>
      </div>
    </div>
  )
}
