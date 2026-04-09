import { useState, useMemo } from 'react';
import { Calculator, Plus, Trash2, Info, TrendingUp, Layers, Zap } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

export function BudgetCalculator() {
  const [activeMethod, setActiveMethod] = useState<'unit' | 'elemental' | 'parametric'>('unit');

  // --- Unit Cost Method State ---
  const [area, setArea] = useState<number>(2500);
  const [quality, setQuality] = useState<'Economy' | 'Standard' | 'Luxury'>('Standard');
  const rates = {
    Economy: 2500, // ₹ per sq ft
    Standard: 3500,
    Luxury: 5500
  };
  const unitTotal = area * rates[quality];

  // --- Elemental Method State ---
  const [elements, setElements] = useState([
    { id: '1', name: 'Foundation', cost: 850000 },
    { id: '2', name: 'Superstructure', cost: 1250000 },
    { id: '3', name: 'Electrical & Plumbing', cost: 450000 },
  ]);
  const [contingencyPercent, setContingencyPercent] = useState(15);
  
  const elementalSubtotal = useMemo(() => elements.reduce((sum, el) => sum + el.cost, 0), [elements]);
  const contingencyAmount = (elementalSubtotal * contingencyPercent) / 100;
  const elementalTotal = elementalSubtotal + contingencyAmount;

  const addElement = () => {
    setElements([...elements, { id: Math.random().toString(), name: 'New Element', cost: 0 }]);
  };

  const updateElement = (id: string, field: 'name' | 'cost', value: string | number) => {
    setElements(elements.map(el => el.id === id ? { ...el, [field]: value } : el));
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
  };

  // --- Parametric Method State ---
  const [volume, setVolume] = useState(15000); // cubic feet
  const [complexity, setComplexity] = useState(7); // 1-10 scale
  
  // Indian Construction Standards 2026 (Approximate)
  const materialFactor = 250; // ₹ per cu ft
  const laborFactor = 45000; // ₹ per complexity unit
  
  const parametricTotal = (volume * materialFactor) + (complexity * laborFactor);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        <Button 
          variant={activeMethod === 'unit' ? 'primary' : 'outline'} 
          onClick={() => setActiveMethod('unit')}
          className="gap-2"
        >
          <Zap className="h-4 w-4" />
          Unit Cost
        </Button>
        <Button 
          variant={activeMethod === 'elemental' ? 'primary' : 'outline'} 
          onClick={() => setActiveMethod('elemental')}
          className="gap-2"
        >
          <Layers className="h-4 w-4" />
          Elemental
        </Button>
        <Button 
          variant={activeMethod === 'parametric' ? 'primary' : 'outline'} 
          onClick={() => setActiveMethod('parametric')}
          className="gap-2"
        >
          <TrendingUp className="h-4 w-4" />
          Parametric
        </Button>
      </div>

      {activeMethod === 'unit' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Zap className="h-5 w-5 text-[#FF6B00]" />
              Unit Cost Method
            </h3>
            <p className="text-sm text-[#1A202C]/60">
              The "Quick Estimate" - Calculates budget based on standard units (sq. ft).
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Total Area (sq. ft)</label>
                <input 
                  type="number" 
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#E2E8F0] p-3 focus:ring-2 focus:ring-[#FF6B00] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Construction Quality</label>
                <select 
                  value={quality}
                  onChange={(e) => setQuality(e.target.value as any)}
                  className="w-full rounded-lg border border-[#E2E8F0] p-3 focus:ring-2 focus:ring-[#FF6B00] outline-none"
                >
                  <option value="Economy">Economy (₹2,500/sq.ft)</option>
                  <option value="Standard">Standard (₹3,500/sq.ft)</option>
                  <option value="Luxury">Luxury (₹5,500/sq.ft)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F4F7F9]">
              <div className="flex items-start gap-2 text-xs text-[#1A202C]/40">
                <Info className="h-4 w-4 shrink-0" />
                <p>Formula: Total Cost = Area × Unit Rate. Best for initial "ballpark" figures.</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-[#1A202C] text-white flex flex-col justify-center items-center text-center">
            <p className="text-white/60 uppercase tracking-widest text-xs font-bold mb-2">Estimated Budget</p>
            <h2 className="text-5xl font-bold text-[#FF6B00]">₹{unitTotal.toLocaleString()}</h2>
            <p className="mt-4 text-sm text-white/40 italic">Based on {quality} standards in 2026</p>
          </Card>
        </div>
      )}

      {activeMethod === 'elemental' && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#FF6B00]" />
                Elemental / Bottom-Up
              </h3>
              <Button size="sm" onClick={addElement} className="gap-2">
                <Plus className="h-4 w-4" /> Add Item
              </Button>
            </div>
            
            <div className="space-y-3">
              {elements.map((el) => (
                <div key={el.id} className="flex gap-3 items-center">
                  <input 
                    type="text" 
                    value={el.name}
                    onChange={(e) => updateElement(el.id, 'name', e.target.value)}
                    className="flex-1 rounded-lg border border-[#E2E8F0] p-2 text-sm"
                    placeholder="Element Name"
                  />
                  <div className="relative w-32 md:w-48">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#1A202C]/40">₹</span>
                    <input 
                      type="number" 
                      value={el.cost}
                      onChange={(e) => updateElement(el.id, 'cost', Number(e.target.value))}
                      className="w-full rounded-lg border border-[#E2E8F0] p-2 pl-6 text-sm font-mono"
                    />
                  </div>
                  <button 
                    onClick={() => removeElement(el.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#F4F7F9]">
              <label className="block text-sm font-bold mb-2">Contingency Fund ({contingencyPercent}%)</label>
              <input 
                type="range" 
                min="0" 
                max="30" 
                value={contingencyPercent}
                onChange={(e) => setContingencyPercent(Number(e.target.value))}
                className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
              />
              <div className="flex justify-between text-[10px] text-[#1A202C]/40 mt-1">
                <span>0% (No Risk)</span>
                <span>30% (High Risk)</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-[#F4F7F9] border-none space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#1A202C]/40">Summary</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#1A202C]/60">Subtotal</span>
                <span className="font-bold">₹{elementalSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#1A202C]/60">Contingency</span>
                <span className="font-bold text-orange-600">+ ₹{contingencyAmount.toLocaleString()}</span>
              </div>
              <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-end">
                <span className="text-xs font-bold uppercase">Total Project</span>
                <span className="text-2xl font-bold text-[#1A202C]">₹{elementalTotal.toLocaleString()}</span>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] text-[10px] leading-relaxed text-[#1A202C]/60">
              <p className="font-bold mb-1">Engineer's Note:</p>
              The Elemental method is the "Detailed Tracker" used by professionals to monitor specific costs like Foundation, Walls, and Electrical.
            </div>
          </Card>
        </div>
      )}

      {activeMethod === 'parametric' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#FF6B00]" />
              Parametric Estimating
            </h3>
            <p className="text-sm text-[#1A202C]/60">
              The "Smart" Way - Uses statistical relationships between historical data and variables.
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Project Volume (cu. ft)</label>
                <input 
                  type="number" 
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#E2E8F0] p-3 focus:ring-2 focus:ring-[#FF6B00] outline-none"
                />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-bold">Complexity Factor</label>
                  <span className="text-sm font-bold text-[#FF6B00]">{complexity}/10</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  step="1"
                  value={complexity}
                  onChange={(e) => setComplexity(Number(e.target.value))}
                  className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#FF6B00]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#F4F7F9] rounded-lg">
                <p className="text-[10px] font-bold text-[#1A202C]/40 uppercase">Material Factor</p>
                <p className="text-sm font-bold">₹250 / cu.ft</p>
              </div>
              <div className="p-3 bg-[#F4F7F9] rounded-lg">
                <p className="text-[10px] font-bold text-[#1A202C]/40 uppercase">Labor Factor</p>
                <p className="text-sm font-bold">₹45,000 / unit</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-[#FF6B00] flex flex-col justify-center">
            <div className="text-center">
              <p className="text-[#1A202C]/40 uppercase tracking-widest text-xs font-bold mb-2">Smart Estimate</p>
              <h2 className="text-5xl font-bold text-[#1A202C]">₹{parametricTotal.toLocaleString()}</h2>
              <div className="mt-6 p-4 bg-orange-50 rounded-xl text-left">
                <p className="text-xs font-bold text-[#FF6B00] mb-2 flex items-center gap-2">
                  <Calculator className="h-3 w-3" /> Calculation Logic
                </p>
                <p className="text-[10px] text-[#1A202C]/70 font-mono">
                  Cost = (Volume × Material Factor) + (Complexity × Labor Factor)<br/>
                  Cost = ({volume} × 250) + ({complexity} × 45,000)
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
