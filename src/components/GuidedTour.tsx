import { useEffect, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

interface TourStepConfig {
  target: string
  title: string
  description: string
  position: 'top' | 'bottom' | 'left' | 'right'
  icon: string
  navigateToStep?: number
}

export default function GuidedTour() {
  const { t } = useTranslation()
  const { tourStep, setTourStep, setShowTour, setStep } = useStore()
  const [highlight, setHighlight] = useState<DOMRect | null>(null)
  const [arrowDir, setArrowDir] = useState<'up' | 'down' | 'left' | 'right'>('down')

  const tourSteps: TourStepConfig[] = [
    {
      target: '[data-tour="step-indicator"]',
      title: '📍 Step Navigation',
      description: 'Navigate between the 5 steps of your health assessment. Click any step to jump to it.',
      position: 'bottom',
      icon: '🧭',
    },
    {
      target: '[data-tour="patient-details"]',
      title: '📝 Patient Details',
      description: 'Enter your personal and medical information. Use your Ayush Bharat ID to auto-fetch medical records.',
      position: 'top',
      icon: '🏥',
      navigateToStep: 1,
    },
    {
      target: '[data-tour="body-model"]',
      title: '🧍 3D Body Model',
      description: 'Rotate the 3D model by dragging. Scroll to zoom. Click on body parts to mark pain areas. Hover to see region names.',
      position: 'top',
      icon: '🔄',
      navigateToStep: 2,
    },
    {
      target: '[data-tour="pain-mapping"]',
      title: '🎯 Pain Mapping',
      description: 'Review your marked pain zones. Add regions manually. Each zone is color-coded by intensity.',
      position: 'top',
      icon: '📊',
      navigateToStep: 3,
    },
    {
      target: '[data-tour="ai-consultation"]',
      title: '🤖 AI Doctor',
      description: 'Chat with the AI doctor. Answer questions about your pain. Use voice input in your preferred language.',
      position: 'top',
      icon: '💬',
      navigateToStep: 4,
    },
    {
      target: '[data-tour="report"]',
      title: '📋 Report & Vitals',
      description: 'Enter vitals, view AI predictions, generate reports, and get a QR code for your doctor.',
      position: 'top',
      icon: '📱',
      navigateToStep: 5,
    },
  ]

  const currentTourStep = tourSteps[tourStep]

  const updateHighlight = useCallback(() => {
    if (!currentTourStep) return
    if (currentTourStep.navigateToStep) {
      setStep(currentTourStep.navigateToStep)
    }
    setTimeout(() => {
      const el = document.querySelector(currentTourStep.target)
      if (el) {
        const rect = el.getBoundingClientRect()
        setHighlight(rect)
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 300)
  }, [tourStep, currentTourStep])

  useEffect(() => {
    updateHighlight()
  }, [updateHighlight])

  const handleNext = () => {
    if (tourStep < tourSteps.length - 1) {
      setTourStep(tourStep + 1)
    } else {
      closeTour()
    }
  }

  const handlePrev = () => {
    if (tourStep > 0) {
      setTourStep(tourStep - 1)
    }
  }

  const closeTour = () => {
    setShowTour(false)
    setTourStep(0)
    setStep(1)
  }

  if (!currentTourStep) return null

  const tooltipStyle: React.CSSProperties = highlight ? {
    position: 'fixed',
    left: Math.min(highlight.left, window.innerWidth - 340),
    top: currentTourStep.position === 'bottom'
      ? highlight.bottom + 16
      : highlight.top - 200,
    zIndex: 10001,
  } : { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 10001 }

  return (
    <div className="fixed inset-0 z-[10000]">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" onClick={closeTour} />

      {/* Highlight cutout */}
      {highlight && (
        <div
          className="absolute border-4 border-white rounded-xl shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] pointer-events-none"
          style={{
            left: highlight.left - 8,
            top: highlight.top - 8,
            width: highlight.width + 16,
            height: highlight.height + 16,
            zIndex: 10000,
          }}
        />
      )}

      {/* Animated arrow pointing to target */}
      {highlight && (
        <div
          className="absolute text-4xl animate-bounce pointer-events-none"
          style={{
            left: highlight.left + highlight.width / 2 - 18,
            top: currentTourStep.position === 'bottom'
              ? highlight.bottom + 2
              : highlight.top - 44,
            zIndex: 10001,
          }}
        >
          {currentTourStep.position === 'bottom' ? '👇' : '👆'}
        </div>
      )}

      {/* Tooltip */}
      <div style={tooltipStyle} className="bg-white rounded-2xl shadow-2xl p-6 w-80 pointer-events-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{currentTourStep.icon}</span>
          <h3 className="font-bold text-gray-800">{currentTourStep.title}</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4">{currentTourStep.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{tourStep + 1} / {tourSteps.length}</span>
          <div className="flex gap-2">
            {tourStep > 0 && (
              <button onClick={handlePrev} className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-600">
                ← {t('back')}
              </button>
            )}
            <button onClick={handleNext} className="px-4 py-1.5 bg-primary text-white rounded-lg text-sm font-medium">
              {tourStep < tourSteps.length - 1 ? `${t('next')} →` : '✅ Done'}
            </button>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mt-3">
          {tourSteps.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i === tourStep ? 'bg-primary w-6' : i < tourStep ? 'bg-green-400' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
