import { useTranslation } from 'react-i18next'
import { useStore } from './store/useStore'
import Header from './components/Header'
import StepIndicator from './components/StepIndicator'
import Step1PatientDetails from './components/Step1PatientDetails'
import Step2BodyModel from './components/Step2BodyModel'
import Step3PainMapping from './components/Step3PainMapping'
import Step4AIConsultation from './components/Step4AIConsultation'
import Step5Report from './components/Step5Report'
import Sidebar from './components/Sidebar'
import GuidedTour from './components/GuidedTour'

export default function App() {
  const { t } = useTranslation()
  const { currentStep, showTour } = useStore()

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1PatientDetails />
      case 2: return <Step2BodyModel />
      case 3: return <Step3PainMapping />
      case 4: return <Step4AIConsultation />
      case 5: return <Step5Report />
      default: return <Step1PatientDetails />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto">
          <StepIndicator />
          <div className="mt-6 animate-fadeIn">
            {renderStep()}
          </div>
        </main>
      </div>
      {showTour && <GuidedTour />}
    </div>
  )
}
