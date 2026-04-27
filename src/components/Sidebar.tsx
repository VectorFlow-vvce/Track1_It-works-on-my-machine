import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'
import CaregiverMode from './CaregiverMode'
import MenstrualTracker from './MenstrualTracker'
import HealthTracker from './HealthTracker'
import MedicationReminder from './MedicationReminder'

type Panel = null | 'caregiver' | 'menstrual' | 'health' | 'medication'

export default function Sidebar() {
  const { t } = useTranslation()
  const { gender } = useStore()
  const [activePanel, setActivePanel] = useState<Panel>(null)

  const items = [
    { key: 'caregiver' as Panel, icon: '👨‍👩‍👧', label: t('caregiver_mode') },
    ...(gender === 'female' ? [{ key: 'menstrual' as Panel, icon: '🩸', label: t('menstrual_tracker') }] : []),
    { key: 'health' as Panel, icon: '📊', label: t('health_tracker') },
    { key: 'medication' as Panel, icon: '💊', label: t('medication_reminder') },
  ]

  return (
    <>
      <aside className="hidden lg:flex flex-col w-16 bg-white shadow-lg items-center py-6 gap-4">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePanel(activePanel === item.key ? null : item.key)}
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all hover:scale-110 ${
              activePanel === item.key ? 'bg-primary/10 shadow-md' : 'hover:bg-gray-100'
            }`}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </aside>

      {/* Mobile bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] flex justify-around py-2 z-40">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePanel(activePanel === item.key ? null : item.key)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-xs ${
              activePanel === item.key ? 'text-primary' : 'text-gray-500'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="truncate max-w-[60px]">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Slide-out panel */}
      {activePanel && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/30" onClick={() => setActivePanel(null)} />
          <div className="relative ml-auto w-full max-w-md bg-white shadow-2xl h-full overflow-y-auto animate-slideIn">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between z-10">
              <h2 className="font-bold text-lg">
                {items.find(i => i.key === activePanel)?.icon}{' '}
                {items.find(i => i.key === activePanel)?.label}
              </h2>
              <button onClick={() => setActivePanel(null)} className="text-gray-400 hover:text-gray-600 text-2xl">
                ✕
              </button>
            </div>
            <div className="p-6">
              {activePanel === 'caregiver' && <CaregiverMode />}
              {activePanel === 'menstrual' && <MenstrualTracker />}
              {activePanel === 'health' && <HealthTracker />}
              {activePanel === 'medication' && <MedicationReminder />}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
