import { create } from 'zustand'

export interface PainZone {
  id: string
  region: string
  intensity: number
  type: string
  description: string
  color: string
  timestamp: string
}

export interface ChatMessage {
  id: string
  role: 'doctor' | 'patient'
  text: string
  timestamp: string
}

export interface Vitals {
  bp: string
  heartRate: string
  temperature: string
  spo2: string
  weight: string
  height: string
}

export interface FamilyMember {
  id: string
  name: string
  relation: string
  painZones: PainZone[]
  severeAlert: boolean
}

export interface MenstrualEntry {
  date: string
  flow: 'light' | 'medium' | 'heavy'
  symptoms: string[]
  notes: string
}

export interface MedicationReminder {
  id: string
  name: string
  dosage: string
  time: string
  frequency: string
  active: boolean
}

interface AppState {
  currentStep: number
  setStep: (s: number) => void

  // Patient
  patientName: string
  age: string
  gender: 'male' | 'female' | 'other'
  bloodGroup: string
  ayushId: string
  knownConditions: string
  currentMedications: string
  allergies: string
  previousPain: string
  setPatientField: (field: string, value: string) => void
  setGender: (g: 'male' | 'female' | 'other') => void

  // Body model
  bodyType: 'male' | 'female'
  setBodyType: (t: 'male' | 'female') => void

  // Pain zones
  painZones: PainZone[]
  addPainZone: (zone: PainZone) => void
  removePainZone: (id: string) => void

  // Chat
  chatMessages: ChatMessage[]
  addChatMessage: (msg: ChatMessage) => void
  doctorQuestionIndex: number
  setDoctorQuestionIndex: (i: number) => void

  // Vitals
  vitals: Vitals
  setVital: (key: keyof Vitals, value: string) => void

  // Report
  reportGenerated: boolean
  setReportGenerated: (v: boolean) => void

  // Family / Caregiver
  familyMembers: FamilyMember[]
  addFamilyMember: (m: FamilyMember) => void

  // Menstrual
  menstrualEntries: MenstrualEntry[]
  addMenstrualEntry: (e: MenstrualEntry) => void

  // Medication
  medications: MedicationReminder[]
  addMedication: (m: MedicationReminder) => void
  toggleMedication: (id: string) => void

  // Tour
  showTour: boolean
  setShowTour: (v: boolean) => void
  tourStep: number
  setTourStep: (s: number) => void
}

export const useStore = create<AppState>((set) => ({
  currentStep: 1,
  setStep: (s) => set({ currentStep: s }),

  patientName: '', age: '', gender: 'male', bloodGroup: '',
  ayushId: '', knownConditions: '', currentMedications: '',
  allergies: '', previousPain: '',
  setPatientField: (field, value) => set((state) => ({ ...state, [field]: value })),
  setGender: (g) => set({ gender: g }),

  bodyType: 'male',
  setBodyType: (t) => set({ bodyType: t }),

  painZones: [],
  addPainZone: (zone) => set((s) => ({ painZones: [...s.painZones, zone] })),
  removePainZone: (id) => set((s) => ({ painZones: s.painZones.filter(z => z.id !== id) })),

  chatMessages: [],
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  doctorQuestionIndex: 0,
  setDoctorQuestionIndex: (i) => set({ doctorQuestionIndex: i }),

  vitals: { bp: '', heartRate: '', temperature: '', spo2: '', weight: '', height: '' },
  setVital: (key, value) => set((s) => ({ vitals: { ...s.vitals, [key]: value } })),

  reportGenerated: false,
  setReportGenerated: (v) => set({ reportGenerated: v }),

  familyMembers: [],
  addFamilyMember: (m) => set((s) => ({ familyMembers: [...s.familyMembers, m] })),

  menstrualEntries: [],
  addMenstrualEntry: (e) => set((s) => ({ menstrualEntries: [...s.menstrualEntries, e] })),

  medications: [],
  addMedication: (m) => set((s) => ({ medications: [...s.medications, m] })),
  toggleMedication: (id) => set((s) => ({
    medications: s.medications.map(m => m.id === id ? { ...m, active: !m.active } : m)
  })),

  showTour: false,
  setShowTour: (v) => set({ showTour: v }),
  tourStep: 0,
  setTourStep: (s) => set({ tourStep: s }),
}))
