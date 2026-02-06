'use client'

import { useState } from 'react'
import { usePlanets } from '@/hooks/useSubgraph'
import { PlanetCard } from '@/components/PlanetCard'
import { StakeForm } from '@/components/StakeForm'
import { UnstakeForm } from '@/components/UnstakeForm'
import type { Planet } from '@/types'

type ModalType = 'stake' | 'unstake' | null

export default function PlanetsPage() {
  const { data: planets, isLoading, error } = usePlanets()
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null)
  const [modalType, setModalType] = useState<ModalType>(null)

  const handleDeploy = (planet: Planet) => {
    setSelectedPlanet(planet)
    setModalType('stake')
  }

  const handleClose = () => {
    setSelectedPlanet(null)
    setModalType(null)
  }

  return (
    <div className="nes-container is-dark with-title">
      <p className="title" style={{ backgroundColor: '#050510' }}>
        🪐 PLANETS
      </p>

      <p style={{ fontSize: '0.6rem', marginBottom: '1rem', color: '#888' }}>
        Select a planet to deploy your mining ships and start earning resources.
      </p>

      {selectedPlanet && modalType && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={handleClose}
        >
          <div
            style={{ maxWidth: '400px', width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            {modalType === 'stake' && (
              <StakeForm planet={selectedPlanet} onClose={handleClose} />
            )}
            {modalType === 'unstake' && (
              <UnstakeForm layer2Address={selectedPlanet.candidate} onClose={handleClose} />
            )}
          </div>
        </div>
      )}

      {isLoading && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#00ffff', fontSize: '0.7rem' }}>
            Scanning galaxy for planets...
          </p>
          <div style={{ marginTop: '1rem', fontSize: '2rem' }}>🛸</div>
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#ff0000', fontSize: '0.7rem' }}>
            ⚠️ Error loading planetary data
          </p>
          <p style={{ color: '#888', fontSize: '0.5rem', marginTop: '0.5rem' }}>
            {error.message}
          </p>
        </div>
      )}

      {planets && planets.length > 0 && (
        <div
          data-testid="planet-list"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {planets.map((planet, index) => (
            <PlanetCard
              key={planet.id}
              planet={planet}
              rank={index + 1}
              onDeploy={handleDeploy}
            />
          ))}
        </div>
      )}

      {planets && planets.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <p style={{ color: '#888', fontSize: '0.7rem' }}>
            No planets found in this sector.
          </p>
        </div>
      )}
    </div>
  )
}
