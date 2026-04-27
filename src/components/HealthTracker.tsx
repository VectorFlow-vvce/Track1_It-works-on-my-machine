import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface HealthEntry {
  date: string
  water: number
  sleep: number
  exercise: number
  mood: string
  steps: number
}

export default function HealthTracker() {
  const { t } = useTranslation()
  const [entries, setEntries] = useState<HealthEntry[]>([])
  const [water, setWater] = useState(4)
  const [sleep, setSleep] = useState(7)
  const [exercise, setExercise] = useState(30)
  const [mood, setMood] = useState('😊')
  const [steps, setSteps] = useState(5000)

  const moods = ['😊', '😐', '😔', '😤', '🤒', '😴']

  const handleSave = () => {
    setEntries(prev => [...prev, {
      date: new Date().toLocaleDateString(),
      water, sleep, exercise, mood, steps,
    }])
  }

  const weeklyAvg = entries.length > 0 ? {
    water: (entries.reduce((a, e) => a + e.water, 0) / entries.length).toFixed(1),
    sleep: (entries.reduce((a, e) => a + e.sleep, 0) / entries.length).toFixed(1),
    steps: Math.round(entries.reduce((a, e) => a + e.steps, 0) / entries.length),
  } : null

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">Track your daily health metrics and build healthy habits.</p>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl">💧</p>
          <p className="text-lg font-bold text-blue-600">{water}</p>
          <p className="text-xs text-gray-500">glasses</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-3 text-center">
          <p className="text-2xl">😴</p>
          <p className="text-lg font-bold text-purple-600">{sleep}h</p>
          <p className="text-xs text-gray-500">sleep</p>
        </div>
        <div className="bg-green-50 rounded-xl p-3 text-center">
          <p className="text-2xl">🏃</p>
          <p className="text-lg font-bold text-green-600">{steps}</p>
          <p className="text-xs text-gray-500">steps</p>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600">Water Intake (glasses): {water}</label>
        <input type="range" min="0" max="15" value={water} onChange={(e) => setWater(Number(e.target.value))}
          className="w-full mt-1" style={{ accentColor: '#3b82f6' }} />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600">Sleep (hours): {sleep}</label>
        <input type="range" min="0" max="12" step="0.5" value={sleep} onChange={(e) => setSleep(Number(e.target.value))}
          className="w-full mt-1" style={{ accentColor: '#7c3aed' }} />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600">Exercise (minutes): {exercise}</label>
        <input type="range" min="0" max="120" step="5" value={exercise} onChange={(e) => setExercise(Number(e.target.value))}
          className="w-full mt-1" style={{ accentColor: '#10b981' }} />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600">Steps: {steps}</label>
        <input type="range" min="0" max="20000" step="500" value={steps} onChange={(e) => setSteps(Number(e.target.value))}
          className="w-full mt-1" style={{ accentColor: '#f59e0b' }} />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600 mb-2 block">Mood</label>
        <div className="flex gap-2">
          {moods.map(m => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`text-2xl p-2 rounded-xl transition ${
                mood === m ? 'bg-yellow-100 scale-125 shadow-md' : 'hover:bg-gray-100'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <button onClick={handleSave} className="w-full btn-primary">
        {t('save')} Today's Entry
      </button>

      {weeklyAvg && (
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="font-medium text-gray-700 mb-2">📈 Weekly Averages</h3>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div>💧 {weeklyAvg.water} glasses</div>
            <div>😴 {weeklyAvg.sleep}h sleep</div>
            <div>🏃 {weeklyAvg.steps} steps</div>
          </div>
        </div>
      )}
    </div>
  )
}
