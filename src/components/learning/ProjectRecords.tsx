import { Card } from '../ui/Card';
import { HardHat, Package, Settings, Info } from 'lucide-react';

export function ProjectRecords() {
  const records = [
    {
      id: '1',
      title: 'C++ Cafe (College Canteen)',
      technique: 'Reinforced Concrete Frame',
      materials: [
        { name: 'M30 Grade Concrete', quantity: '1,200 m³', purpose: 'Main Structure' },
        { name: 'Solar Panels', quantity: '50 Units', purpose: 'Renewable Energy' },
        { name: 'Composite Cladding', quantity: '800 m²', purpose: 'Exterior Facade' }
      ],
      process: [
        'Excavation and raft foundation laying',
        'Column and beam casting (RC frame)',
        'Roof slab pouring with solar mounts',
        'Internal partitioning and kitchen setup',
        'Smart lighting and HVAC integration'
      ]
    },
    {
      id: '2',
      title: 'College Seminar Hall',
      technique: 'Acoustic Steel Structure',
      materials: [
        { name: 'Acoustic Wall Panels', quantity: '2,500 m²', purpose: 'Sound Insulation' },
        { name: 'Structural Steel Trusses', quantity: '150 Tons', purpose: 'Large Span Roof' },
        { name: 'Fire-Rated Glass', quantity: '400 m²', purpose: 'Entrance Facade' }
      ],
      process: [
        'Deep pile foundation for high load',
        'Steel truss assembly and lifting',
        'Acoustic treatment and wall layering',
        'Tiered seating arrangement construction',
        'AV and lighting system calibration'
      ]
    },
    {
      id: '3',
      title: 'NH-87 Four-Laning (Paramakudi–Ramanathapuram)',
      technique: 'Flexible Pavement Construction',
      materials: [
        { name: 'Bituminous Concrete', quantity: '45,000 Tons', purpose: 'Surface Course' },
        { name: 'Granular Sub-Base', quantity: '120,000 m³', purpose: 'Load Distribution' },
        { name: 'Reinforcement Steel', quantity: '1,200 Tons', purpose: 'Culverts & Bridges' }
      ],
      process: [
        'Clearing and grubbing of the 46.7 km corridor',
        'Earthwork and embankment construction',
        'Laying of sub-base and base courses',
        'Bituminous layering and compaction',
        'Installation of road safety signage and lighting'
      ]
    },
    {
      id: '4',
      title: 'Pamban–Rameswaram Alternative Road',
      technique: 'Marine Viaduct Construction',
      materials: [
        { name: 'Marine-Grade Concrete', quantity: '25,000 m³', purpose: 'Piers & Deck' },
        { name: 'Epoxy-Coated Rebar', quantity: '3,500 Tons', purpose: 'Corrosion Resistance' },
        { name: 'High-Damping Bearings', quantity: '120 Units', purpose: 'Seismic Isolation' }
      ],
      process: [
        'Bathymetric survey of the Pamban channel',
        'Piling in marine environment using jack-up barges',
        'Pre-casting of viaduct segments on shore',
        'Segment launching and post-tensioning',
        'Deck finishing and crash barrier installation'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {records.map((record) => (
          <Card key={record.id} className="overflow-hidden bg-white border-none shadow-lg">
            <div className="bg-[#1A202C] p-4 text-white">
              <h3 className="text-lg font-bold">{record.title}</h3>
              <p className="text-xs text-white/60 uppercase tracking-widest font-bold mt-1">{record.technique}</p>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#FF6B00] mb-3">
                  <Package className="h-4 w-4" />
                  Material Inventory
                </h4>
                <div className="space-y-2">
                  {record.materials.map((mat, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-[#F4F7F9] pb-2 last:border-0">
                      <div>
                        <p className="font-bold">{mat.name}</p>
                        <p className="text-[#1A202C]/40">{mat.purpose}</p>
                      </div>
                      <span className="font-mono font-bold bg-[#F4F7F9] px-2 py-1 rounded">{mat.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#FF6B00] mb-3">
                  <Settings className="h-4 w-4" />
                  Construction Process
                </h4>
                <div className="space-y-3">
                  {record.process.map((step, i) => (
                    <div key={i} className="flex gap-3 text-xs">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white font-bold">
                        {i + 1}
                      </span>
                      <p className="text-[#1A202C]/70 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F4F7F9]">
                <div className="flex items-center gap-2 text-[10px] font-bold text-[#1A202C]/30 uppercase">
                  <Info className="h-3 w-3" />
                  Technical Specification: LOD 400
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
