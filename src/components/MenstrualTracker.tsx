import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

export default function MenstrualTracker() {
  const { t } = useTranslation()
  const { menstrualEntries, addMenstrualEntry } = useStore()
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [flow, setFlow] = useState<'light' | 'medium' | 'heavy'>('medium')
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [notes, setNotes] = useState('')

  const symptomOptions = ['Cramps', 'Headache', 'Bloating', 'Fatigue', 'Mood swings', 'Back pain', 'Nausea', 'Breast tenderness']

  const toggleSymptom = (s: string) => {
    setSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  const handleSave = () => {
    addMenstrualEntry({ date, flow, symptoms, notes })
    setNotes('')
    setSymptoms([])
  }

  // Calculate cycle info
  const lastEntry = menstrualEntries[menstrualEntries.length - 1]
  const daysSinceLast = lastEntry
    ? Math.floor((Date.now() - new Date(lastEntry.date).getTime()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">Track your menstrual cycle, symptoms, and patterns.</p>

      {daysSinceLast !== null && (
        <div className="bg-pink-50 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-pink-600">{daysSinceLast}</p>
          <p className="text-sm text-pink-500">days since last period</p>
          <div className="mt-2 w-full bg-pink-200 rounded-full h-2">
            <div
              className="bg-pink-500 h-2 rounded-full transition-all"
              style={{ width: `${Math.min((daysSinceLast / 28) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">Estimated 28-day cycle</p>
        </div>
      )}

      <div>
        <label className="text-sm font-medium text-gray-600">Date</label>
        <input
          type="date"
          className="input-field mt-1"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600 mb-2 block">Flow</label>
        <div className="flex gap-2">
          {(['light', 'medium', 'heavy'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFlow(f)}
              className={`flex-1 py-2 rounded-xl text-sm capitalize transition ${
                flow === f ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {f === 'light' ? '💧' : f === 'medium' ? '💧💧' : '💧💧💧'} {f}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600 mb-2 block">Symptoms</label>
        <div className="flex flex-wrap gap-2">
          {symptomOptions.map(s => (
            <button
              key={s}
              onClick={() => toggleSymptom(s)}
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                symptoms.includes(s) ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600">Notes</label>
        <textarea
          className="input-field mt-1 h-16 resize-none"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any additional notes..."
        />
      </div>

      <button onClick={handleSave} className="w-full btn-primary">
        {t('save')} Entry
      </button>

      {/* History */}
      {menstrualEntries.length > 0 && (
        <div className="mt-4">
          <h3 className="font-medium text-gray-700 mb-2">History</h3>
          <div className="space-y-2">
            {menstrualEntries.slice(-5).reverse().map((entry, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{entry.date}</span>
                  <span className="capitalize text-pink-600">{entry.flow}</span>
                </div>
                {entry.symptoms.length > 0 && (
                  <p className="text-gray-500 text-xs mt-1">{entry.symptoms.join(', ')}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
