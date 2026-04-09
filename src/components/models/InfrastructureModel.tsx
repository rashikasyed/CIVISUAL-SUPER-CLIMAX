import { useState, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, Text, Html, useHelper } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Role } from '../../types';
import { Layers, Box, Maximize2, Info, Minimize2 } from 'lucide-react';
import { cn } from '../../lib/utils';

type ModelType = 'NH-87 Highway' | 'Rameswaram Airport' | 'Pamban Bridge' | 'ECR Widening' | 'Canteen' | 'Seminar Hall' | '1BHK House' | '2BHK House' | '3BHK House';

// --- 3D Components ---

function AirportModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Runway */}
      {activeLayers.includes('Foundation') && (
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => onSelect('Main Runway 09/27')}>
          <planeGeometry args={[30, 5]} />
          <meshStandardMaterial color="#2d3748" />
        </mesh>
      )}
      
      {/* Terminal Building */}
      {activeLayers.includes('Structural') && (
        <group>
          <mesh position={[-5, 1, 5]} onClick={() => onSelect('Main Terminal Building')}>
            <boxGeometry args={[10, 3, 6]} />
            <meshStandardMaterial color="#edf2f7" />
          </mesh>
          {/* Control Tower */}
          <mesh position={[2, 4, 5]} onClick={() => onSelect('ATC Tower')}>
            <cylinderGeometry args={[1, 1.5, 6, 8]} />
            <meshStandardMaterial color="#cbd5e0" />
          </mesh>
          <mesh position={[2, 7, 5]} onClick={() => onSelect('ATC Control Cab')}>
            <cylinderGeometry args={[1.8, 1.2, 1.5, 8]} />
            <meshStandardMaterial color="#3182ce" transparent opacity={0.6} />
          </mesh>
        </group>
      )}

      {/* Hangars & Details */}
      {activeLayers.includes('Finishing') && (
        <group>
          <mesh position={[8, 1, 6]} onClick={() => onSelect('Maintenance Hangar')}>
            <boxGeometry args={[6, 3, 4]} />
            <meshStandardMaterial color="#a0aec0" />
          </mesh>
          {/* Runway Markings */}
          {[-10, -5, 0, 5, 10].map(x => (
            <mesh key={x} position={[x, -0.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2, 0.3]} />
              <meshStandardMaterial color="white" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function BridgeModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Water Body */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 20]} />
        <meshStandardMaterial color="#3182ce" transparent opacity={0.6} />
      </mesh>

      {/* Piers */}
      {activeLayers.includes('Foundation') && (
        <group>
          {[-10, -5, 0, 5, 10].map(x => (
            <mesh key={x} position={[x, -1, 0]} onClick={() => onSelect(`Bridge Pier ${x}`)}>
              <cylinderGeometry args={[0.8, 1.2, 4, 16]} />
              <meshStandardMaterial color="#4a5568" />
            </mesh>
          ))}
        </group>
      )}

      {/* Deck */}
      {activeLayers.includes('Structural') && (
        <mesh position={[0, 1.2, 0]} onClick={() => onSelect('Main Bridge Deck')}>
          <boxGeometry args={[30, 0.5, 4]} />
          <meshStandardMaterial color="#2d3748" />
        </mesh>
      )}

      {/* Cables/Suspension (Stylized for Pamban) */}
      {activeLayers.includes('Finishing') && (
        <group>
          {/* Pylons */}
          {[-7, 7].map(x => (
            <group key={x} position={[x, 1.5, 0]}>
              <mesh position={[0, 3, 1.8]} onClick={() => onSelect('Suspension Pylon')}>
                <boxGeometry args={[0.4, 6, 0.4]} />
                <meshStandardMaterial color="#cbd5e0" />
              </mesh>
              <mesh position={[0, 3, -1.8]} onClick={() => onSelect('Suspension Pylon')}>
                <boxGeometry args={[0.4, 6, 0.4]} />
                <meshStandardMaterial color="#cbd5e0" />
              </mesh>
            </group>
          ))}
          {/* Railings */}
          <mesh position={[0, 1.8, 1.9]} onClick={() => onSelect('Safety Railing')}>
            <boxGeometry args={[30, 0.6, 0.1]} />
            <meshStandardMaterial color="#FF6B00" />
          </mesh>
          <mesh position={[0, 1.8, -1.9]} onClick={() => onSelect('Safety Railing')}>
            <boxGeometry args={[30, 0.6, 0.1]} />
            <meshStandardMaterial color="#FF6B00" />
          </mesh>
        </group>
      )}
    </group>
  );
}

function HouseModel({ type, activeLayers, onSelect }: { type: '1BHK' | '2BHK' | '3BHK', activeLayers: string[], onSelect: (name: string) => void }) {
  const rooms = type === '1BHK' ? 1 : type === '2BHK' ? 2 : 3;
  
  return (
    <group>
      {/* Foundation */}
      {activeLayers.includes('Foundation') && (
        <mesh position={[0, -0.25, 0]} onClick={() => onSelect('Reinforced Concrete Foundation')}>
          <boxGeometry args={[8, 0.5, 8]} />
          <meshStandardMaterial color="#4a5568" />
        </mesh>
      )}

      {/* Walls & Structure */}
      {activeLayers.includes('Structural') && (
        <group>
          {/* Main Body */}
          <mesh position={[0, 1.5, 0]} onClick={() => onSelect(`${type} Main Structure`)}>
            <boxGeometry args={[7, 3, 7]} />
            <meshStandardMaterial color="#f7fafc" transparent opacity={0.8} />
          </mesh>
          {/* Room Partitions */}
          {Array.from({ length: rooms }).map((_, i) => (
            <mesh key={i} position={[i - 1, 1.5, 0]} onClick={() => onSelect(`Bedroom ${i + 1} Wall`)}>
              <boxGeometry args={[0.1, 3, 3]} />
              <meshStandardMaterial color="#cbd5e0" />
            </mesh>
          ))}
        </group>
      )}

      {/* Roof & Windows */}
      {activeLayers.includes('Finishing') && (
        <group>
          {/* Slanted Roof */}
          <mesh position={[0, 3.5, 0]} rotation={[0, 0, 0]} onClick={() => onSelect('Pitched Roof')}>
            <coneGeometry args={[5.5, 2, 4]} />
            <meshStandardMaterial color="#FF6B00" />
          </mesh>
          {/* Windows */}
          {[-2, 2].map(x => (
            <mesh key={x} position={[x, 1.8, 3.51]} onClick={() => onSelect('Double Glazed Window')}>
              <planeGeometry args={[1.2, 1.2]} />
              <meshStandardMaterial color="#3182ce" transparent opacity={0.6} />
            </mesh>
          ))}
          {/* Door */}
          <mesh position={[0, 0.8, 3.51]} onClick={() => onSelect('Main Entrance Door')}>
            <planeGeometry args={[1, 2]} />
            <meshStandardMaterial color="#744210" />
          </mesh>
        </group>
      )}
    </group>
  );
}

function DamModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Foundation & Terrain */}
      {activeLayers.includes('Foundation') && (
        <group>
          <mesh position={[0, -2.5, 0]} onClick={() => onSelect('Main Foundation Bed')}>
            <boxGeometry args={[12, 1, 8]} />
            <meshStandardMaterial color="#4a5568" roughness={0.8} />
          </mesh>
          <mesh position={[-7, -1, 0]} rotation={[0, 0, 0.5]}>
            <boxGeometry args={[4, 6, 8]} />
            <meshStandardMaterial color="#2d3748" roughness={1} />
          </mesh>
          <mesh position={[7, -1, 0]} rotation={[0, 0, -0.5]}>
            <boxGeometry args={[4, 6, 8]} />
            <meshStandardMaterial color="#2d3748" roughness={1} />
          </mesh>
        </group>
      )}
      
      {/* Main Wall Structure */}
      {activeLayers.includes('Structural') && (
        <group>
          <mesh position={[0, 1, 0]} onClick={() => onSelect('Curved Gravity Wall')}>
            <cylinderGeometry args={[8, 10, 6, 32, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#718096" side={THREE.DoubleSide} roughness={0.5} />
          </mesh>
          {/* Top Walkway */}
          <mesh position={[0, 4, 0]} onClick={() => onSelect('Crest Roadway')}>
            <cylinderGeometry args={[8.2, 8.2, 0.5, 32, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#2d3748" side={THREE.DoubleSide} />
          </mesh>
          {/* Vertical Piers */}
          {[-2, -1, 0, 1, 2].map(i => (
            <mesh key={i} position={[i * 1.5, 3, 0.5]} onClick={() => onSelect(`Gate Pier ${i + 3}`)}>
              <boxGeometry args={[0.3, 2, 1]} />
              <meshStandardMaterial color="#4a5568" />
            </mesh>
          ))}
        </group>
      )}

      {/* Water Body */}
      <mesh position={[0, 0, -3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[25, 15]} />
        <meshStandardMaterial color="#3182ce" transparent opacity={0.7} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Power House */}
      {activeLayers.includes('MEP') && (
        <mesh position={[0, -1.5, 4]} onClick={() => onSelect('Hydroelectric Power Station')}>
          <boxGeometry args={[4, 2, 3]} />
          <meshStandardMaterial color="#a0aec0" />
        </mesh>
      )}
    </group>
  );
}

function HospitalModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Foundation */}
      {activeLayers.includes('Foundation') && (
        <mesh position={[0, -0.5, 0]} onClick={() => onSelect('Reinforced Concrete Slab')}>
          <boxGeometry args={[10, 1, 10]} />
          <meshStandardMaterial color="#4a5568" />
        </mesh>
      )}
      
      {/* Main Building Wings */}
      {activeLayers.includes('Structural') && (
        <group>
          {/* Central Core */}
          <mesh position={[0, 3, 0]} onClick={() => onSelect('Central Medical Core')}>
            <boxGeometry args={[4, 6, 4]} />
            <meshStandardMaterial color="#f7fafc" />
          </mesh>
          {/* Left Wing */}
          <mesh position={[-4, 2, 0]} onClick={() => onSelect('Inpatient Wing A')}>
            <boxGeometry args={[4, 4, 3]} />
            <meshStandardMaterial color="#edf2f7" />
          </mesh>
          {/* Right Wing */}
          <mesh position={[4, 2, 0]} onClick={() => onSelect('Inpatient Wing B')}>
            <boxGeometry args={[4, 4, 3]} />
            <meshStandardMaterial color="#edf2f7" />
          </mesh>
          {/* Helipad */}
          <mesh position={[0, 6.2, 0]} onClick={() => onSelect('Emergency Helipad')}>
            <cylinderGeometry args={[2, 2, 0.2, 32]} />
            <meshStandardMaterial color="#cbd5e0" />
          </mesh>
        </group>
      )}

      {/* Finishing Details */}
      {activeLayers.includes('Finishing') && (
        <group>
          {/* Red Cross Symbols */}
          <mesh position={[0, 4.5, 2.1]}>
            <boxGeometry args={[1, 0.2, 0.1]} />
            <meshStandardMaterial color="#e53e3e" />
          </mesh>
          <mesh position={[0, 4.5, 2.1]}>
            <boxGeometry args={[0.2, 1, 0.1]} />
            <meshStandardMaterial color="#e53e3e" />
          </mesh>
          {/* Windows */}
          {[-1.5, 0, 1.5].map(x => (
            [1, 2, 3, 4, 5].map(y => (
              <mesh key={`${x}-${y}`} position={[x, y, 2.01]}>
                <planeGeometry args={[0.8, 0.6]} />
                <meshStandardMaterial color="#3182ce" transparent opacity={0.4} />
              </mesh>
            ))
          ))}
        </group>
      )}

      {/* Ambulance Bay */}
      {activeLayers.includes('Structural') && (
        <mesh position={[0, 0.5, 4]} onClick={() => onSelect('Ambulance Entrance')}>
          <boxGeometry args={[6, 1, 4]} />
          <meshStandardMaterial color="#cbd5e0" />
        </mesh>
      )}
    </group>
  );
}

function RoadModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Sub-base Layers */}
      {activeLayers.includes('Foundation') && (
        <group>
          <mesh position={[0, -0.8, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => onSelect('Granular Sub-base')}>
            <planeGeometry args={[30, 10]} />
            <meshStandardMaterial color="#744210" />
          </mesh>
          <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => onSelect('Base Course')}>
            <planeGeometry args={[30, 9]} />
            <meshStandardMaterial color="#4a5568" />
          </mesh>
        </group>
      )}
      
      {/* Asphalt Surface */}
      {activeLayers.includes('Structural') && (
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => onSelect('Wearing Course (Asphalt)')}>
          <planeGeometry args={[30, 8]} />
          <meshStandardMaterial color="#1a202c" roughness={0.9} />
        </mesh>
      )}

      {/* Road Markings & Furniture */}
      {activeLayers.includes('Finishing') && (
        <group>
          {/* Center Lines */}
          {[-10, -5, 0, 5, 10].map(x => (
            <mesh key={x} position={[x, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2, 0.2]} />
              <meshStandardMaterial color="white" />
            </mesh>
          ))}
          {/* Side Barriers */}
          <mesh position={[0, 0.4, 4]} onClick={() => onSelect('Safety Guardrail')}>
            <boxGeometry args={[30, 0.8, 0.1]} />
            <meshStandardMaterial color="#cbd5e0" metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.4, -4]} onClick={() => onSelect('Safety Guardrail')}>
            <boxGeometry args={[30, 0.8, 0.1]} />
            <meshStandardMaterial color="#cbd5e0" metalness={0.8} />
          </mesh>
          {/* Street Lights */}
          {[-8, 0, 8].map(x => (
            <group key={x} position={[x, 0, 4.5]}>
              <mesh position={[0, 3, 0]} onClick={() => onSelect('Smart Street Light')}>
                <cylinderGeometry args={[0.1, 0.1, 6]} />
                <meshStandardMaterial color="#2d3748" />
              </mesh>
              <mesh position={[0, 6, -1]} rotation={[0.5, 0, 0]}>
                <boxGeometry args={[0.2, 0.1, 2]} />
                <meshStandardMaterial color="#4a5568" />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

function CanteenModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Foundation */}
      {activeLayers.includes('Foundation') && (
        <mesh position={[0, -0.25, 0]} onClick={() => onSelect('Raft Foundation')}>
          <boxGeometry args={[12, 0.5, 10]} />
          <meshStandardMaterial color="#4a5568" />
        </mesh>
      )}
      
      {/* Main Structure */}
      {activeLayers.includes('Structural') && (
        <group>
          {/* Main Hall */}
          <mesh position={[0, 2, 0]} onClick={() => onSelect('Main Dining Area')}>
            <boxGeometry args={[10, 4, 8]} />
            <meshStandardMaterial color="#f7fafc" transparent opacity={0.6} />
          </mesh>
          {/* Kitchen Area */}
          <mesh position={[4, 2, -2]} onClick={() => onSelect('Kitchen & Storage')}>
            <boxGeometry args={[4, 4, 4]} />
            <meshStandardMaterial color="#edf2f7" />
          </mesh>
        </group>
      )}

      {/* Roof & Finishing */}
      {activeLayers.includes('Finishing') && (
        <group>
          <mesh position={[0, 4.2, 0]} rotation={[0.1, 0, 0]} onClick={() => onSelect('Solar-Ready Roof')}>
            <boxGeometry args={[11, 0.4, 9]} />
            <meshStandardMaterial color="#FF6B00" />
          </mesh>
          {/* Tables & Chairs */}
          {[-3, 0, 3].map(x => (
            [-2, 2].map(z => (
              <group key={`${x}-${z}`} position={[x, 0.4, z]}>
                <mesh onClick={() => onSelect('Dining Table')}>
                  <boxGeometry args={[1.5, 0.1, 1]} />
                  <meshStandardMaterial color="#718096" />
                </mesh>
                <mesh position={[0, -0.4, 0]}>
                  <cylinderGeometry args={[0.05, 0.05, 0.8]} />
                  <meshStandardMaterial color="#2d3748" />
                </mesh>
              </group>
            ))
          ))}
        </group>
      )}
    </group>
  );
}

function SeminarHallModel({ activeLayers, onSelect }: { activeLayers: string[], onSelect: (name: string) => void }) {
  return (
    <group>
      {/* Foundation */}
      {activeLayers.includes('Foundation') && (
        <mesh position={[0, -0.5, 0]} onClick={() => onSelect('Deep Pile Foundation')}>
          <boxGeometry args={[15, 1, 12]} />
          <meshStandardMaterial color="#2d3748" />
        </mesh>
      )}
      
      {/* Main Auditorium */}
      {activeLayers.includes('Structural') && (
        <group>
          <mesh position={[0, 3, 0]} onClick={() => onSelect('Auditorium Shell')}>
            <boxGeometry args={[13, 6, 10]} />
            <meshStandardMaterial color="#edf2f7" />
          </mesh>
          {/* Stage Area */}
          <mesh position={[0, 1, -4]} onClick={() => onSelect('Main Stage Platform')}>
            <boxGeometry args={[10, 1, 2]} />
            <meshStandardMaterial color="#744210" />
          </mesh>
        </group>
      )}

      {/* Modern Facade & Roof */}
      {activeLayers.includes('Finishing') && (
        <group>
          {/* Curved Roof */}
          <mesh position={[0, 6.2, 0]} rotation={[Math.PI / 2, 0, 0]} onClick={() => onSelect('Acoustic Roof Panel')}>
            <cylinderGeometry args={[8, 8, 0.5, 32, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#FF6B00" side={THREE.DoubleSide} />
          </mesh>
          {/* Entrance Columns */}
          {[-4, -2, 2, 4].map(x => (
            <mesh key={x} position={[x, 2, 5.5]} onClick={() => onSelect('Architectural Column')}>
              <cylinderGeometry args={[0.3, 0.3, 4]} />
              <meshStandardMaterial color="#cbd5e0" />
            </mesh>
          ))}
          {/* Glass Entrance */}
          <mesh position={[0, 2, 5.1]} onClick={() => onSelect('Glass Facade')}>
            <planeGeometry args={[10, 4]} />
            <meshStandardMaterial color="#3182ce" transparent opacity={0.3} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// --- Main Component ---

interface InfrastructureModelProps {
  role?: Role;
}

export function InfrastructureModel({ role }: InfrastructureModelProps) {
  const getInitialModel = (): ModelType => {
    if (role === 'Client') return '1BHK House';
    if (role === 'Govt Authority') return 'NH-87 Highway';
    if (role === 'Student') return 'Canteen';
    return 'Canteen';
  };

  const [selectedModel, setSelectedModel] = useState<ModelType>(getInitialModel());
  const [activeLayers, setActiveLayers] = useState<string[]>(['Foundation', 'Structural', 'Finishing']);
  const [highlightedComponent, setHighlightedComponent] = useState<string | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const getModelsForRole = (): ModelType[] => {
    switch (role) {
      case 'Client':
        return ['1BHK House', '2BHK House', '3BHK House'];
      case 'Govt Authority':
        return ['NH-87 Highway', 'Rameswaram Airport', 'Pamban Bridge', 'ECR Widening'];
      case 'Student':
        return ['NH-87 Highway', 'Rameswaram Airport', 'Pamban Bridge', 'ECR Widening', 'Canteen', 'Seminar Hall', '1BHK House', '2BHK House', '3BHK House'];
      case 'Engineer':
        return ['NH-87 Highway', 'Rameswaram Airport', 'Pamban Bridge', 'ECR Widening', 'Canteen', 'Seminar Hall', '1BHK House', '2BHK House', '3BHK House'];
      default:
        return ['Canteen', 'Seminar Hall'];
    }
  };

  const models = getModelsForRole();
  const layers = ['Foundation', 'Structural', 'Finishing', 'MEP'];

  const toggleLayer = (layer: string) => {
    setActiveLayers(prev => 
      prev.includes(layer) ? prev.filter(l => l !== layer) : [...prev, layer]
    );
  };

  const renderModel = () => {
    const props = { activeLayers, onSelect: setHighlightedComponent };
    switch (selectedModel) {
      case 'NH-87 Highway': return <RoadModel {...props} />;
      case 'ECR Widening': return <RoadModel {...props} />;
      case 'Rameswaram Airport': return <AirportModel {...props} />;
      case 'Pamban Bridge': return <BridgeModel {...props} />;
      case 'Canteen': return <CanteenModel {...props} />;
      case 'Seminar Hall': return <SeminarHallModel {...props} />;
      case '1BHK House': return <HouseModel type="1BHK" {...props} />;
      case '2BHK House': return <HouseModel type="2BHK" {...props} />;
      case '3BHK House': return <HouseModel type="3BHK" {...props} />;
      default: return null;
    }
  };

  return (
    <div className={cn("grid gap-6", isFullScreen ? "fixed inset-0 z-[100] bg-[#F4F7F9] p-6 overflow-hidden" : "lg:grid-cols-4")}>
      {!isFullScreen && (
        <Card className="p-4 bg-white lg:col-span-1">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#1A202C]/40">Model Selector</h3>
          <div className="space-y-2">
            {models.map((model) => (
              <Button
                key={model}
                variant={selectedModel === model ? 'primary' : 'ghost'}
                className="w-full justify-start"
                onClick={() => {
                  setSelectedModel(model);
                  setHighlightedComponent(null);
                }}
              >
                {model}
              </Button>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#1A202C]/40">Layer Toggles</h3>
            <div className="space-y-2">
              {layers.map((layer) => (
                <label key={layer} className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#E2E8F0] p-3 transition-all hover:bg-[#F4F7F9]">
                  <input 
                    type="checkbox" 
                    checked={activeLayers.includes(layer)}
                    onChange={() => toggleLayer(layer)}
                    className="h-4 w-4 rounded border-[#E2E8F0] text-[#FF6B00] focus:ring-[#FF6B00]"
                  />
                  <span className="text-sm font-medium">{layer}</span>
                </label>
              ))}
            </div>
          </div>
        </Card>
      )}

      <Card className={cn("p-6 bg-white relative flex flex-col", isFullScreen ? "h-full w-full" : "lg:col-span-3")}>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-[#FF6B00]" />
            <h3 className="text-xl font-bold">{selectedModel} 3D Model</h3>
          </div>
          <div className="flex gap-2">
            {isFullScreen && (
              <div className="mr-4 flex gap-2">
                {models.map(m => (
                  <Button 
                    key={m} 
                    size="sm" 
                    variant={selectedModel === m ? 'primary' : 'outline'}
                    onClick={() => setSelectedModel(m)}
                  >
                    {m}
                  </Button>
                ))}
              </div>
            )}
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => setIsFullScreen(!isFullScreen)}
            >
              {isFullScreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            </Button>
          </div>
        </div>

        <div className={cn("relative flex-1 overflow-hidden rounded-2xl bg-[#1A202C] border-2 border-[#E2E8F0]", isFullScreen ? "h-full" : "h-[600px]")}>
          <Canvas shadows dpr={[1, 2]}>
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={[12, 12, 12]} fov={50} />
              <OrbitControls 
                enablePan={true} 
                enableZoom={true} 
                minPolarAngle={0} 
                maxPolarAngle={Math.PI / 2.1} 
              />
              
              <ambientLight intensity={0.6} />
              <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
              <spotLight position={[-10, 15, 10]} angle={0.2} penumbra={1} intensity={2} castShadow />
              
              <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.3}>
                {renderModel()}
              </Float>

              <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={30} blur={2.5} far={5} />
              <Environment preset="city" />
              
              {/* Ground Grid */}
              <gridHelper args={[30, 30, "#2d3748", "#2d3748"]} position={[0, -2.4, 0]} />
            </Suspense>
          </Canvas>

          <div className="absolute top-6 left-6 pointer-events-none">
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Real-Time 3D Engine v2.0</p>
            <p className="text-sm text-white/60">Drag to rotate • Scroll to zoom • Click parts for info</p>
          </div>

          {highlightedComponent && (
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="absolute top-6 right-6 rounded-xl bg-white p-4 shadow-2xl border-2 border-[#FF6B00] w-72 z-10"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs text-[#1A202C]/40 uppercase font-bold tracking-widest">Component Analysis</p>
                <button className="text-[#1A202C]/40 hover:text-[#1A202C]" onClick={() => setHighlightedComponent(null)}>×</button>
              </div>
              <p className="text-xl font-bold text-[#FF6B00]">{highlightedComponent}</p>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-xs border-b border-[#F4F7F9] pb-2">
                  <span className="text-[#1A202C]/60">Status:</span>
                  <span className="font-bold text-green-600">Structural Integrity Verified</span>
                </div>
                <div className="flex justify-between text-xs border-b border-[#F4F7F9] pb-2">
                  <span className="text-[#1A202C]/60">Material:</span>
                  <span className="font-bold">M40 Grade Concrete</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#1A202C]/60">Last Scan:</span>
                  <span className="font-bold">Today, 08:30 AM</span>
                </div>
              </div>
              <Button size="sm" className="w-full mt-4 h-9 text-xs">Open Engineering Specs</Button>
            </motion.div>
          )}

          <div className="absolute bottom-6 left-6 flex gap-4">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-md border border-white/10">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">BIM Level 3 Sync</span>
            </div>
          </div>
        </div>

        {!isFullScreen && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 bg-[#F4F7F9] border-none">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF6B00] shadow-sm">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#1A202C]/40 font-bold uppercase">Active Layers</p>
                  <p className="text-sm font-bold">{activeLayers.length} Layers Loaded</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-[#F4F7F9] border-none">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF6B00] shadow-sm">
                  <Box className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#1A202C]/40 font-bold uppercase">LOD Level</p>
                  <p className="text-sm font-bold">Level 400 (Fabrication)</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-[#F4F7F9] border-none">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF6B00] shadow-sm">
                  <Info className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#1A202C]/40 font-bold uppercase">Coordinates</p>
                  <p className="text-sm font-bold">SAEC Campus Site</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </Card>
    </div>
  );
}
