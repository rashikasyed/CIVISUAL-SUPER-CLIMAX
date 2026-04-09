import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Calculator, Ruler, Weight, Grid } from 'lucide-react';

export function Calculators() {
  const [concrete, setConcrete] = useState({ length: 0, width: 0, depth: 0, result: 0 });
  const [steel, setSteel] = useState({ length: 0, diameter: 0, result: 0 });
  const [bricks, setBricks] = useState({ length: 0, height: 0, thickness: 0, result: 0 });

  const calculateConcrete = () => {
    const volume = concrete.length * concrete.width * concrete.depth;
    setConcrete({ ...concrete, result: volume });
  };

  const calculateSteel = () => {
    // Formula: (D^2 / 162) * L
    const weight = (Math.pow(steel.diameter, 2) / 162) * steel.length;
    setSteel({ ...steel, result: weight });
  };

  const calculateBricks = () => {
    // Standard brick size with mortar: 0.2m x 0.1m x 0.1m = 0.002 m3
    const volume = bricks.length * bricks.height * bricks.thickness;
    const count = Math.ceil(volume / 0.002);
    setBricks({ ...bricks, result: count });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="p-6 bg-white">
        <div className="mb-4 flex items-center gap-2 text-[#FF6B00]">
          <Ruler className="h-5 w-5" />
          <h3 className="text-lg font-bold">Concrete Volume</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Length (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setConcrete({ ...concrete, length: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Width (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setConcrete({ ...concrete, width: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Depth (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setConcrete({ ...concrete, depth: Number(e.target.value) })}
            />
          </div>
          <Button className="w-full" onClick={calculateConcrete}>Calculate Volume</Button>
          <div className="mt-4 rounded-xl bg-[#F4F7F9] p-4 text-center">
            <p className="text-sm text-[#1A202C]/60">Total Volume</p>
            <p className="text-2xl font-bold">{concrete.result.toFixed(2)} m³</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-white">
        <div className="mb-4 flex items-center gap-2 text-[#FF6B00]">
          <Weight className="h-5 w-5" />
          <h3 className="text-lg font-bold">Steel Weight</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Diameter (mm)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setSteel({ ...steel, diameter: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Length (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setSteel({ ...steel, length: Number(e.target.value) })}
            />
          </div>
          <Button className="w-full" onClick={calculateSteel}>Calculate Weight</Button>
          <div className="mt-4 rounded-xl bg-[#F4F7F9] p-4 text-center">
            <p className="text-sm text-[#1A202C]/60">Total Weight</p>
            <p className="text-2xl font-bold">{steel.result.toFixed(2)} kg</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-white">
        <div className="mb-4 flex items-center gap-2 text-[#FF6B00]">
          <Grid className="h-5 w-5" />
          <h3 className="text-lg font-bold">Brick Count</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Wall Length (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setBricks({ ...bricks, length: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Wall Height (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setBricks({ ...bricks, height: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A202C]/40 uppercase mb-1">Thickness (m)</label>
            <input 
              type="number" 
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              onChange={(e) => setBricks({ ...bricks, thickness: Number(e.target.value) })}
            />
          </div>
          <Button className="w-full" onClick={calculateBricks}>Calculate Count</Button>
          <div className="mt-4 rounded-xl bg-[#F4F7F9] p-4 text-center">
            <p className="text-sm text-[#1A202C]/60">Estimated Bricks</p>
            <p className="text-2xl font-bold">{bricks.result.toLocaleString()} units</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
