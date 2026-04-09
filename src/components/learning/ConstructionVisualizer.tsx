import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Info } from 'lucide-react';
import { cn } from '../../lib/utils';

type Stage = 'Foundation' | 'Columns' | 'Beams' | 'Slab' | 'Finishing';

export function ConstructionVisualizer() {
  const [activeStage, setActiveStage] = useState<Stage>('Foundation');

  const stages: Stage[] = ['Foundation', 'Columns', 'Beams', 'Slab', 'Finishing'];

  const stageDetails = {
    Foundation: {
      title: 'Foundation Stage',
      description: 'Excavation and rebar placement. The foundation is the most critical part of the structure, transferring the load to the soil.',
      details: ['Excavation depth: 1.5m', 'PCC (Plain Cement Concrete) layer', 'Footing reinforcement', 'Column starter bars'],
      visual: 'bg-amber-100 border-amber-300'
    },
    Columns: {
      title: 'Columns Stage',
      description: 'Vertical structural members that carry the load from the beams to the foundation.',
      details: ['Shuttering (Formwork)', 'Reinforcement cage', 'Concrete pouring (M25/M30)', 'Curing process'],
      visual: 'bg-slate-100 border-slate-300'
    },
    Beams: {
      title: 'Beams Stage',
      description: 'Horizontal structural members that support the slab and transfer the load to the columns.',
      details: ['Beam bottom shuttering', 'Side shuttering', 'Main and stirrup reinforcement', 'Lapping zones'],
      visual: 'bg-blue-50 border-blue-200'
    },
    Slab: {
      title: 'Slab Stage',
      description: 'The horizontal surface that provides the floor/roof. It acts as a diaphragm for the structure.',
      details: ['Slab shuttering', 'Electrical conduits', 'Top and bottom reinforcement', 'Concrete casting'],
      visual: 'bg-gray-100 border-gray-300'
    },
    Finishing: {
      title: 'Finishing Stage',
      description: 'The final stage including brickwork, plastering, flooring, and painting.',
      details: ['Brick masonry', 'Plastering (Internal/External)', 'Flooring (Tiles/Marble)', 'Painting and Fixtures'],
      visual: 'bg-orange-50 border-orange-200'
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="p-6 bg-white lg:col-span-2">
        <div className="mb-6 flex flex-wrap gap-2">
          {stages.map((stage) => (
            <Button
              key={stage}
              variant={activeStage === stage ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveStage(stage)}
            >
              {stage}
            </Button>
          ))}
        </div>

        <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F4F7F9] p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex h-full w-full flex-col items-center justify-center"
            >
              <div className={cn(
                "h-64 w-full max-w-md rounded-xl border-4 shadow-xl transition-all duration-500",
                stageDetails[activeStage].visual
              )}>
                {/* Visual representation of the stage */}
                <div className="flex h-full w-full items-center justify-center p-4 text-center">
                  {activeStage === 'Foundation' && (
                    <div className="space-y-4 w-full">
                      <div className="h-12 w-full bg-amber-800/20 rounded-t-lg" />
                      <div className="h-24 w-full bg-amber-900/40 rounded-b-lg flex items-center justify-center">
                        <div className="grid grid-cols-4 gap-2 w-full px-4">
                          {[1,2,3,4].map(i => <div key={i} className="h-16 w-2 bg-slate-400 mx-auto" />)}
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStage === 'Columns' && (
                    <div className="flex gap-8">
                      {[1,2,3].map(i => <div key={i} className="h-48 w-12 bg-slate-400 rounded-sm border-2 border-slate-500" />)}
                    </div>
                  )}
                  {activeStage === 'Beams' && (
                    <div className="w-full space-y-8">
                      <div className="h-8 w-full bg-blue-400 rounded-sm border-2 border-blue-500" />
                      <div className="flex justify-around">
                        {[1,2].map(i => <div key={i} className="h-24 w-8 bg-slate-400" />)}
                      </div>
                    </div>
                  )}
                  {activeStage === 'Slab' && (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <div className="h-4 w-full bg-gray-400 rounded-sm" />
                      <div className="h-32 w-full bg-gray-200 border-x-2 border-gray-400" />
                    </div>
                  )}
                  {activeStage === 'Finishing' && (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="relative h-48 w-64 bg-white border-2 border-orange-200 rounded-lg shadow-inner overflow-hidden">
                        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-1 p-2">
                          {Array.from({length: 16}).map((_, i) => <div key={i} className="bg-orange-100 rounded-sm" />)}
                        </div>
                        <div className="absolute bottom-0 h-12 w-full bg-slate-200" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-6 text-xl font-black text-[#1A202C] uppercase tracking-widest">{activeStage}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>

      <Card className="p-6 bg-white">
        <div className="mb-4 flex items-center gap-2 text-[#FF6B00]">
          <Info className="h-5 w-5" />
          <h3 className="text-lg font-bold">Stage Details</h3>
        </div>
        <h4 className="text-xl font-bold mb-2">{stageDetails[activeStage].title}</h4>
        <p className="text-[#1A202C]/60 mb-6">{stageDetails[activeStage].description}</p>
        
        <div className="space-y-3">
          <p className="text-sm font-bold uppercase tracking-wider text-[#1A202C]/40">Key Components</p>
          {stageDetails[activeStage].details.map((detail, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg bg-[#F4F7F9] p-3 text-sm font-medium">
              <div className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
              {detail}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
