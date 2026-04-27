import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

export default function MedicationReminder() {
  const { t } = useTranslation()
  const { medications, addMedication, toggleMedication } = useStore()
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [dosage, setDosage] = useState('')
  const [time, setTime] = useState('08:00')
  const [frequency, setFrequency] = useState('daily')
  const [prescriptionFile, setPrescriptionFile] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleAdd = () => {
    if (!name) return
    addMedication({
      id: Date.now().toString(),
      name,
      dosage,
      time,
      frequency,
      active: true,
    })
    setName('')
    setDosage('')
    setShowAdd(false)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPrescriptionFile(file.name)
      // Simulate OCR extraction
      setTimeout(() => {
        addMedication({ id: Date.now().toString(), name: 'Paracetamol 500mg', dosage: '1 tablet', time: '08:00', frequency: 'twice daily', active: true })
        addMedication({ id: (Date.now() + 1).toString(), name: 'Omeprazole 20mg', dosage: '1 capsule', time: '07:00', frequency: 'daily', active: true })
      }, 1000)
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">Set medication reminders and upload prescriptions for automatic scheduling.</p>

      {/* Upload prescription */}
      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-blue-50 transition"
      >
        <input ref={fileRef} type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileUpload} />
        <p className="text-3xl mb-2">📄</p>
        <p className="text-sm text-gray-600">{t('upload_prescription')}</p>
        <p className="text-xs text-gray-400 mt-1">Upload image or PDF - AI will extract medications</p>
        {prescriptionFile && (
          <p className="text-sm text-green-600 mt-2">✅ {prescriptionFile} uploaded</p>
        )}
      </div>

      {/* Medication list */}
      {medications.length > 0 && (
        <div className="space-y-2">
          {medications.map((med) => (
            <div key={med.id} className={`flex items-center gap-3 p-3 rounded-xl transition ${
              med.active ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200 opacity-60'
            }`}>
              <button
                onClick={() => toggleMedication(med.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${
                  med.active ? 'border-green-500 bg-green-500 text-white' : 'border-gray-300'
                }`}
              >
                {med.active ? '✓' : ''}
              </button>
              <div className="flex-1">
                <p className="font-medium text-gray-800 text-sm">{med.name}</p>
                <p className="text-xs text-gray-500">{med.dosage} • {med.time} • {med.frequency}</p>
              </div>
              <span className="text-lg">💊</span>
            </div>
          ))}
        </div>
      )}

      {/* Add manually */}
      {showAdd ? (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Medication name" />
          <input className="input-field" value={dosage} onChange={(e) => setDosage(e.target.value)} placeholder="Dosage (e.g., 1 tablet)" />
          <div className="flex gap-2">
            <input type="time" className="input-field flex-1" value={time} onChange={(e) => setTime(e.target.value)} />
            <select className="input-field flex-1" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
              <option value="daily">Daily</option>
              <option value="twice daily">Twice Daily</option>
              <option value="weekly">Weekly</option>
              <option value="as needed">As Needed</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowAdd(false)} className="flex-1 py-2 bg-gray-200 rounded-xl text-sm">
              {t('cancel')}
            </button>
            <button onClick={handleAdd} className="flex-1 btn-primary text-sm">
              {t('save')}
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAdd(true)}
          className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-primary hover:text-primary transition"
        >
          ➕ Add Medication Manually
        </button>
      )}

      {/* Next reminder */}
      {medications.filter(m => m.active).length > 0 && (
        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
          <p className="text-sm font-medium text-yellow-800">⏰ Next Reminder</p>
          <p className="text-lg font-bold text-yellow-700 mt-1">
            {medications.filter(m => m.active)[0]?.name} at {medications.filter(m => m.active)[0]?.time}
          </p>
        </div>
      )}
    </div>
  )
}
