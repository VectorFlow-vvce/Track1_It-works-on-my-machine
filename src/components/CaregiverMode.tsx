import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore, FamilyMember } from '../store/useStore'

export default function CaregiverMode() {
  const { t } = useTranslation()
  const { familyMembers, addFamilyMember } = useStore()
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [relation, setRelation] = useState('')

  const handleAdd = () => {
    if (!name || !relation) return
    addFamilyMember({
      id: Date.now().toString(),
      name,
      relation,
      painZones: [],
      severeAlert: false,
    })
    setName('')
    setRelation('')
    setShowAdd(false)
  }

  // Simulated family data
  const demoMembers: FamilyMember[] = familyMembers.length > 0 ? familyMembers : [
    {
      id: '1',
      name: 'Rajesh Kumar',
      relation: 'Father',
      painZones: [
        { id: '1', region: 'lower_back', intensity: 7, type: 'dull_ache', description: '', color: '#f59e0b', timestamp: new Date().toISOString() },
      ],
      severeAlert: false,
    },
    {
      id: '2',
      name: 'Priya Kumar',
      relation: 'Mother',
      painZones: [
        { id: '2', region: 'left_knee', intensity: 9, type: 'sharp', description: '', color: '#dc2626', timestamp: new Date().toISOString() },
      ],
      severeAlert: true,
    },
  ]

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Monitor your family members' health and get notified about severe symptoms.
      </p>

      {demoMembers.map((member) => (
        <div key={member.id} className={`p-4 rounded-xl border ${
          member.severeAlert ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-800">{member.name}</p>
              <p className="text-sm text-gray-500">{member.relation}</p>
            </div>
            {member.severeAlert && (
              <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full animate-pulse">
                🚨 {t('severe_alert')}
              </span>
            )}
          </div>
          {member.painZones.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {member.painZones.map(z => (
                <span key={z.id} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: z.color }}>
                  {t(z.region)} ({z.intensity}/10)
                </span>
              ))}
            </div>
          )}
        </div>
      ))}

      {showAdd ? (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <input
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('name')}
          />
          <input
            className="input-field"
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            placeholder="Relation (Father, Mother, etc.)"
          />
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
          ➕ {t('add_family')}
        </button>
      )}
    </div>
  )
}
