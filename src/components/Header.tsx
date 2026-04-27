import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

export default function Header() {
  const { t, i18n } = useTranslation()
  const { setShowTour } = useStore()

  const changeLang = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <header className="gradient-bg text-white px-6 py-4 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
            💓
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">PulseMap</h1>
            <p className="text-xs text-white/70">AI Health Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowTour(true)}
            className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition"
          >
            🎯 {t('guided_tour')}
          </button>

          <div className="flex gap-1 bg-white/10 rounded-lg p-1">
            {[
              { code: 'en', label: 'EN' },
              { code: 'hi', label: 'हि' },
              { code: 'kn', label: 'ಕ' },
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLang(lang.code)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  i18n.language === lang.code
                    ? 'bg-white text-purple-700'
                    : 'text-white/80 hover:bg-white/20'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
