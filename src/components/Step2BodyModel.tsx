import { useRef, useState, useMemo, useCallback } from 'react'
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'
import * as THREE from 'three'

interface BodyRegion {
  name: string
  key: string
  position: [number, number, number]
  size: [number, number, number]
}

const BODY_REGIONS: BodyRegion[] = [
  { name: 'head', key: 'head', position: [0, 1.6, 0], size: [0.22, 0.25, 0.22] },
  { name: 'neck', key: 'neck', position: [0, 1.32, 0], size: [0.1, 0.1, 0.1] },
  { name: 'left_shoulder', key: 'left_shoulder', position: [-0.35, 1.2, 0], size: [0.15, 0.1, 0.12] },
  { name: 'right_shoulder', key: 'right_shoulder', position: [0.35, 1.2, 0], size: [0.15, 0.1, 0.12] },
  { name: 'chest', key: 'chest', position: [0, 1.0, 0.05], size: [0.35, 0.25, 0.15] },
  { name: 'upper_back', key: 'upper_back', position: [0, 1.0, -0.1], size: [0.35, 0.25, 0.1] },
  { name: 'abdomen', key: 'abdomen', position: [0, 0.7, 0.03], size: [0.3, 0.2, 0.15] },
  { name: 'lower_back', key: 'lower_back', position: [0, 0.65, -0.1], size: [0.3, 0.2, 0.1] },
  { name: 'left_arm', key: 'left_arm', position: [-0.5, 0.9, 0], size: [0.08, 0.35, 0.08] },
  { name: 'right_arm', key: 'right_arm', position: [0.5, 0.9, 0], size: [0.08, 0.35, 0.08] },
  { name: 'left_hand', key: 'left_hand', position: [-0.55, 0.5, 0], size: [0.07, 0.1, 0.05] },
  { name: 'right_hand', key: 'right_hand', position: [0.55, 0.5, 0], size: [0.07, 0.1, 0.05] },
  { name: 'left_hip', key: 'left_hip', position: [-0.15, 0.5, 0], size: [0.15, 0.12, 0.15] },
  { name: 'right_hip', key: 'right_hip', position: [0.15, 0.5, 0], size: [0.15, 0.12, 0.15] },
  { name: 'left_thigh', key: 'left_thigh', position: [-0.15, 0.25, 0], size: [0.12, 0.25, 0.12] },
  { name: 'right_thigh', key: 'right_thigh', position: [0.15, 0.25, 0], size: [0.12, 0.25, 0.12] },
  { name: 'left_knee', key: 'left_knee', position: [-0.15, 0.0, 0], size: [0.1, 0.1, 0.1] },
  { name: 'right_knee', key: 'right_knee', position: [0.15, 0.0, 0], size: [0.1, 0.1, 0.1] },
  { name: 'left_leg', key: 'left_leg', position: [-0.15, -0.25, 0], size: [0.08, 0.25, 0.08] },
  { name: 'right_leg', key: 'right_leg', position: [0.15, -0.25, 0], size: [0.08, 0.25, 0.08] },
  { name: 'left_foot', key: 'left_foot', position: [-0.15, -0.5, 0.05], size: [0.08, 0.06, 0.15] },
  { name: 'right_foot', key: 'right_foot', position: [0.15, -0.5, 0.05], size: [0.08, 0.06, 0.15] },
]

function HumanBody({ onRegionClick, hoveredRegion, setHoveredRegion, isFemale }: {
  onRegionClick: (region: string) => void
  hoveredRegion: string | null
  setHoveredRegion: (r: string | null) => void
  isFemale: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const skinColor = new THREE.Color('#e8beac')
  const skinMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: skinColor,
    roughness: 0.7,
    metalness: 0.05,
  }), [])

  // Build a humanoid shape from primitives
  const torsoWidth = isFemale ? 0.28 : 0.32
  const hipWidth = isFemale ? 0.34 : 0.3
  const shoulderWidth = isFemale ? 0.36 : 0.42

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1.6, 0]} material={skinMaterial}>
        <sphereGeometry args={[0.2, 32, 32]} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.35, 0]} material={skinMaterial}>
        <cylinderGeometry args={[0.07, 0.08, 0.12, 16]} />
      </mesh>
      {/* Torso upper */}
      <mesh position={[0, 1.05, 0]} material={skinMaterial}>
        <boxGeometry args={[shoulderWidth, 0.35, 0.2]} />
      </mesh>
      {/* Torso lower */}
      <mesh position={[0, 0.72, 0]} material={skinMaterial}>
        <boxGeometry args={[torsoWidth, 0.3, 0.18]} />
      </mesh>
      {/* Hips */}
      <mesh position={[0, 0.5, 0]} material={skinMaterial}>
        <boxGeometry args={[hipWidth, 0.15, 0.18]} />
      </mesh>
      {/* Left arm upper */}
      <mesh position={[-shoulderWidth / 2 - 0.08, 1.0, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.05, 0.3, 8, 16]} />
      </mesh>
      {/* Left arm lower */}
      <mesh position={[-shoulderWidth / 2 - 0.08, 0.6, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.04, 0.28, 8, 16]} />
      </mesh>
      {/* Left hand */}
      <mesh position={[-shoulderWidth / 2 - 0.08, 0.38, 0]} material={skinMaterial}>
        <sphereGeometry args={[0.05, 16, 16]} />
      </mesh>
      {/* Right arm upper */}
      <mesh position={[shoulderWidth / 2 + 0.08, 1.0, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.05, 0.3, 8, 16]} />
      </mesh>
      {/* Right arm lower */}
      <mesh position={[shoulderWidth / 2 + 0.08, 0.6, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.04, 0.28, 8, 16]} />
      </mesh>
      {/* Right hand */}
      <mesh position={[shoulderWidth / 2 + 0.08, 0.38, 0]} material={skinMaterial}>
        <sphereGeometry args={[0.05, 16, 16]} />
      </mesh>
      {/* Left thigh */}
      <mesh position={[-0.12, 0.25, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.07, 0.25, 8, 16]} />
      </mesh>
      {/* Left shin */}
      <mesh position={[-0.12, -0.12, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.055, 0.28, 8, 16]} />
      </mesh>
      {/* Left foot */}
      <mesh position={[-0.12, -0.38, 0.04]} material={skinMaterial}>
        <boxGeometry args={[0.08, 0.05, 0.16]} />
      </mesh>
      {/* Right thigh */}
      <mesh position={[0.12, 0.25, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.07, 0.25, 8, 16]} />
      </mesh>
      {/* Right shin */}
      <mesh position={[0.12, -0.12, 0]} material={skinMaterial}>
        <capsuleGeometry args={[0.055, 0.28, 8, 16]} />
      </mesh>
      {/* Right foot */}
      <mesh position={[0.12, -0.38, 0.04]} material={skinMaterial}>
        <boxGeometry args={[0.08, 0.05, 0.16]} />
      </mesh>

      {isFemale && (
        <>
          <mesh position={[-0.1, 1.08, 0.1]} material={skinMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh position={[0.1, 1.08, 0.1]} material={skinMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
        </>
      )}

      {/* Clickable regions (invisible) */}
      {BODY_REGIONS.map((region) => (
        <mesh
          key={region.key}
          position={region.position}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation()
            onRegionClick(region.key)
          }}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation()
            setHoveredRegion(region.key)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHoveredRegion(null)
            document.body.style.cursor = 'default'
          }}
        >
          <boxGeometry args={region.size} />
          <meshStandardMaterial
            transparent
            opacity={hoveredRegion === region.key ? 0.35 : 0}
            color={hoveredRegion === region.key ? '#3b82f6' : '#ffffff'}
          />
        </mesh>
      ))}

      {/* Hover label */}
      {hoveredRegion && (() => {
        const r = BODY_REGIONS.find(b => b.key === hoveredRegion)
        if (!r) return null
        return (
          <Html position={[r.position[0], r.position[1] + 0.2, r.position[2]]} center>
            <div className="bg-black/80 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap pointer-events-none">
              {hoveredRegion.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </div>
          </Html>
        )
      })()}
    </group>
  )
}

export default function Step2BodyModel() {
  const { t } = useTranslation()
  const { bodyType, setBodyType, setStep, addPainZone, painZones } = useStore()
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [showPainDialog, setShowPainDialog] = useState(false)
  const [painIntensity, setPainIntensity] = useState(5)
  const [painType, setPainType] = useState('sharp')

  const painTypes = ['sharp', 'dull_ache', 'throbbing', 'burning', 'radiating', 'tingling', 'pressure', 'cramp']

  const getColorForIntensity = (intensity: number) => {
    if (intensity >= 8) return '#dc2626'
    if (intensity >= 5) return '#f59e0b'
    if (intensity >= 3) return '#3b82f6'
    return '#10b981'
  }

  const handleRegionClick = useCallback((region: string) => {
    setSelectedRegion(region)
    setShowPainDialog(true)
  }, [])

  const handleAddPain = () => {
    if (!selectedRegion) return
    addPainZone({
      id: Date.now().toString(),
      region: selectedRegion,
      intensity: painIntensity,
      type: painType,
      description: '',
      color: getColorForIntensity(painIntensity),
      timestamp: new Date().toISOString(),
    })
    setShowPainDialog(false)
    setSelectedRegion(null)
  }

  return (
    <div className="glass-card p-6" data-tour="body-model">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🧍 {t('select_body')}</h2>

      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setBodyType('male')}
          className={`flex-1 py-3 rounded-xl font-medium transition-all ${
            bodyType === 'male' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600'
          }`}
        >
          👨 {t('male')}
        </button>
        <button
          onClick={() => setBodyType('female')}
          className={`flex-1 py-3 rounded-xl font-medium transition-all ${
            bodyType === 'female' ? 'bg-pink-500 text-white shadow-lg' : 'bg-gray-100 text-gray-600'
          }`}
        >
          👩 {t('female')}
        </button>
      </div>

      <p className="text-sm text-gray-500 text-center mb-3">💡 {t('rotate_hint')}</p>

      <div className="bg-gradient-to-b from-gray-100 to-gray-200 rounded-2xl overflow-hidden" style={{ height: '500px' }}>
        <Canvas camera={{ position: [0, 0.8, 2.5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <directionalLight position={[-5, 3, -5]} intensity={0.3} />
          <pointLight position={[0, 3, 2]} intensity={0.4} />
          <HumanBody
            onRegionClick={handleRegionClick}
            hoveredRegion={hoveredRegion}
            setHoveredRegion={setHoveredRegion}
            isFemale={bodyType === 'female'}
          />
          <OrbitControls
            enablePan={false}
            minDistance={1.5}
            maxDistance={5}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
          />
          <gridHelper args={[4, 20, '#ddd', '#eee']} position={[0, -0.5, 0]} />
        </Canvas>
      </div>

      {/* Pain markers legend */}
      {painZones.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {painZones.map(z => (
            <span key={z.id} className="text-xs px-3 py-1 rounded-full text-white" style={{ background: z.color }}>
              {t(z.region)} - {t(z.type)} ({z.intensity}/10)
            </span>
          ))}
        </div>
      )}

      {/* Pain dialog */}
      {showPainDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl">
            <h3 className="text-lg font-bold mb-4">
              📍 {selectedRegion && t(selectedRegion)}
            </h3>

            <div className="mb-4">
              <label className="text-sm font-medium text-gray-600">{t('pain_intensity')}: {painIntensity}/10</label>
              <input
                type="range"
                min="1"
                max="10"
                value={painIntensity}
                onChange={(e) => setPainIntensity(Number(e.target.value))}
                className="w-full mt-2"
                style={{
                  accentColor: getColorForIntensity(painIntensity)
                }}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Light</span><span>Mild</span><span>Moderate</span><span>Severe</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium text-gray-600 mb-2 block">{t('pain_type')}</label>
              <div className="grid grid-cols-2 gap-2">
                {painTypes.map(pt => (
                  <button
                    key={pt}
                    onClick={() => setPainType(pt)}
                    className={`text-sm py-2 px-3 rounded-lg transition ${
                      painType === pt ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {t(pt)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowPainDialog(false)} className="flex-1 py-2 bg-gray-100 rounded-xl text-gray-600">
                {t('cancel')}
              </button>
              <button onClick={handleAddPain} className="flex-1 btn-primary">
                {t('save')}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={() => setStep(1)} className="px-6 py-3 bg-gray-100 rounded-xl text-gray-600 font-medium">
          ← {t('back')}
        </button>
        <button onClick={() => setStep(3)} className="btn-primary">
          {t('next')} →
        </button>
      </div>
    </div>
  )
}
