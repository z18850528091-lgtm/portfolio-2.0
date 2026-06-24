/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Eye, Layers, Settings, Ruler, Sparkles } from 'lucide-react';

export default function InspectorCanvas() {
  const [viewMode, setViewMode] = useState<'blueprint' | 'render'>('render');
  const [showRulers, setShowRulers] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoordinates({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <div 
      id="inspector-canvas"
      className="relative w-full rounded-2xl bg-white border border-black/[0.08] p-6 overflow-hidden transition-all duration-500 shadow-sm"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Decorative Blur Accent */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Utility Header */}
      <div className="flex items-center justify-between border-b border-black/[0.05] pb-4 mb-5 relative z-10">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-sm" />
          </div>
          <span className="text-xs font-mono text-neutral-500 select-none ml-2 tracking-wide font-bold">
            ui_system_blueprint.fig
          </span>
        </div>

        {/* Live Controller Buttons */}
        <div className="flex items-center gap-2">
          <button 
            id="toggle-rulers-btn"
            onClick={() => setShowRulers(!showRulers)}
            title="Toggle Measuring Guides"
            className={`p-1.5 rounded-md hover:bg-neutral-100 text-neutral-500 transition-colors ${showRulers ? 'bg-neutral-100 text-neutral-900 font-bold' : ''}`}
          >
            <Ruler className="w-3.5 h-3.5" />
          </button>
          
          <div className="bg-neutral-100 p-1 rounded-lg flex items-center border border-black/[0.04]">
            <button
              id="mode-render-btn"
              onClick={() => setViewMode('render')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold tracking-wide transition-all ${
                viewMode === 'render' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>渲染视觉 (Render)</span>
            </button>
            <button
              id="mode-blueprint-btn"
              onClick={() => setViewMode('blueprint')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold tracking-wide transition-all ${
                viewMode === 'blueprint' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>蓝图骨架 (Blueprint)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Artboard Box */}
      <div className="relative min-h-[280px] rounded-xl bg-neutral-50 border border-black/[0.05] flex flex-col items-center justify-center p-4">
        {/* Dynamic Coordinates Hover tag */}
        {isHovered && showRulers && (
          <div className="absolute top-3 left-3 bg-white border border-neutral-200 rounded-lg px-2.5 py-1 pointer-events-none z-30 shadow-sm">
            <span className="font-mono text-[10px] text-blue-600 tracking-wider font-extrabold">
              X: {coordinates.x}px &nbsp; Y: {coordinates.y}px
            </span>
          </div>
        )}

        {/* Rendering high fidelity mock or wireframe skeleton */}
        {viewMode === 'render' ? (
          /* DESIGN VIEW */
          <div className="relative w-full max-w-[340px] bg-white rounded-xl p-5 border border-black/[0.05] shadow-sm transition-all duration-300">
            {/* Real-time spacing helper */}
            {showRulers && isHovered && (
              <>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-[9px] font-mono px-1 rounded text-white pointer-events-none z-10 shadow-sm">
                  gap: 20px
                </div>
                <div className="absolute -left-6 top-1/2 -translate-y-1/2 bg-sky-600 text-[9px] font-mono px-1 rounded text-white pointer-events-none z-10 -rotate-90 shadow-sm">
                  w: 340px
                </div>
              </>
            )}

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                  YC
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-800 tracking-wide">Aura Controls</h4>
                  <p className="text-[10px] font-mono text-neutral-400 font-bold">SYSTEM STABLE</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[9px] font-mono text-blue-600 font-bold">
                ACTIVE
              </span>
            </div>

            {/* Smart Glass Card */}
            <div className="bg-neutral-50 rounded-lg p-3 border border-black/[0.03] mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono text-neutral-500 font-bold">CABIN HYDRATION</span>
                <span className="text-[10px] font-mono text-neutral-600 font-bold">82%</span>
              </div>
              {/* Dynamic slide track simulation on hover */}
              <div className="h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full transition-all duration-1000" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-neutral-50 p-2.5 rounded-lg border border-black/[0.03] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-mono text-neutral-400 font-bold">CABIN VOL</p>
                  <p className="text-xs font-mono font-bold text-neutral-800">18 dB</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="bg-neutral-50 p-2.5 rounded-lg border border-black/[0.03] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-mono text-neutral-400 font-bold">THERMAL</p>
                  <p className="text-xs font-mono font-bold text-neutral-800">24.5 °C</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
            </div>
          </div>
        ) : (
          /* BLUEPRINT WIREFRAME VIEW */
          <div className="relative w-full max-w-[340px] bg-transparent border border-dashed border-blue-500/40 rounded-xl p-5">
            {/* Blueprint Grid Markers */}
            {showRulers && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[102%] h-[1px] border-t border-blue-500/20 absolute" />
                <div className="h-[108%] w-[1px] border-l border-blue-500/20 absolute" />
              </div>
            )}

            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border border-blue-500/60 border-dashed flex items-center justify-center text-blue-600 font-mono text-[9px] font-bold">
                  ID:1
                </div>
                <div>
                  <div className="h-3 w-16 bg-blue-500/10 border border-blue-500/30 rounded" />
                  <div className="h-2 w-10 bg-neutral-200 mt-1 rounded" />
                </div>
              </div>
              <div className="h-4 w-12 border border-blue-500/40 border-dashed rounded flex items-center justify-center text-[8px] font-mono text-blue-600">
                BOX-A
              </div>
            </div>

            {/* Simulated interactive padding bounds */}
            <div className="border border-dashed border-blue-500/60 bg-blue-500/5 rounded-lg p-3 mb-3 relative z-10">
              <div className="absolute top-0.5 right-1 text-[7px] font-mono text-blue-500 select-none font-bold">
                P:12px
              </div>
              <div className="h-2 w-full bg-blue-500/20 mb-2 rounded" />
              <div className="h-1.5 w-3/4 bg-blue-500/10 rounded" />
            </div>

            <div className="grid grid-cols-2 gap-2 relative z-10">
              <div className="border border-dashed border-blue-500/30 p-2.5 rounded-lg bg-blue-500/5">
                <div className="h-2 w-10 bg-blue-500/20 mb-1 rounded" />
                <div className="h-3 w-7 bg-blue-500/10 rounded" />
              </div>
              <div className="border border-dashed border-blue-500/30 p-2.5 rounded-lg bg-blue-500/5">
                <div className="h-2 w-10 bg-blue-500/20 mb-1 rounded" />
                <div className="h-3 w-7 bg-blue-500/10 rounded" />
              </div>
            </div>
          </div>
        )}

        {/* Laser Ruler Crosshair */}
        {showRulers && isHovered && (
          <>
            <div 
              style={{ left: `${coordinates.x}px` }}
              className="absolute top-0 bottom-0 w-[1px] bg-red-400/40 border-l border-dashed border-red-500/20 pointer-events-none"
            />
            <div 
              style={{ top: `${coordinates.y}px` }}
              className="absolute left-0 right-0 h-[1px] bg-red-400/40 border-t border-dashed border-red-500/20 pointer-events-none"
            />
          </>
        )}
      </div>

      {/* Footer statistics metadata */}
      <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-neutral-500 select-none">
        <div className="flex items-center gap-1.5 text-neutral-500 font-bold">
          <Settings className="w-3 h-3 animate-spin" />
          <span>AUTOSAVED</span>
        </div>
        <div className="flex items-center gap-3 text-neutral-500 font-bold">
          <span>O_SCALE: 100%</span>
          <span>CURVE: EASE-OUT-IN-CUBIC</span>
        </div>
      </div>
    </div>
  );
}
