import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

const steps = ['step1', 'step2', 'step3', 'step4', 'step5']

export default function StepIndicator() {
  const { t } = useTranslation()
  const { currentStep, setStep } = useStore()

  return (
    <div className="flex items-center justify-center gap-2 py-4" data-tour="step-indicator">
      {steps.map((key, i) => {
        const stepNum = i + 1
        const isActive = currentStep === stepNum
        const isComplete = currentStep > stepNum

        return (
          <div key={key} className="flex items-center">
            <button
              onClick={() => setStep(stepNum)}
              className={`step-indicator ${
                isActive ? 'step-active' : isComplete ? 'step-complete' : 'step-pending'
              }`}
            >
              {isComplete ? '✓' : stepNum}
            </button>
            <span className={`ml-2 text-sm hidden md:inline ${
              isActive ? 'text-primary font-semibold' : 'text-gray-400'
            }`}>
              {t(key)}
            </span>
            {i < steps.length - 1 && (
              <div className={`w-8 md:w-16 h-0.5 mx-2 ${
                isComplete ? 'bg-success' : 'bg-gray-200'
              }`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
