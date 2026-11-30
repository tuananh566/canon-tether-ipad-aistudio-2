import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Unlock, Upload, RotateCcw, ArrowLeftRight, Download } from 'lucide-react';
import { usePinchPan } from '../utils/usePinchPan';
import type { TetherPhoto } from '../types/tether';

interface CompareStageProps {
  photoA: TetherPhoto | null;
  photoB: TetherPhoto | null;
  activeSlot: 'A' | 'B';
  onSelectSlot: (slot: 'A' | 'B') => void;
  lockedSlot: 'A' | 'B' | null;
  onToggleLockSlot: (slot: 'A' | 'B') => void;
  onSwap: () => void;
  onImportExternal: (slot: 'A' | 'B', file: File) => void;
  onDownloadOriginal: (photo: TetherPhoto) => void;
}

export const CompareStage: React.FC<CompareStageProps> = ({
  photoA,
  photoB,
  activeSlot,
  onSelectSlot,
  lockedSlot,
  onToggleLockSlot,
  onSwap,
  onImportExternal,
  onDownloadOriginal,
}) => {
  const {
    stageRef,
    zoom,
    pan,
    dragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
    onDoubleClick,
    resetView,
  } = usePinchPan(1, 20);

  const isZoomedOrPanned = zoom > 1 || pan.x !== 0 || pan.y !== 0;

  const [swapCount, setSwapCount] = useState(0);
  const fileInputARef = useRef<HTMLInputElement | null>(null);
  const fileInputBRef = useRef<HTMLInputElement | null>(null);

  const canAnimateSwap = photoA?.id !== photoB?.id;

  const handleSwapClick = () => {
    setSwapCount((c) => c + 1);
    onSwap();
  };

  const renderPane = (slot: 'A' | 'B', photo: TetherPhoto | null) => {
    const isActive = activeSlot === slot;
    const borderClass =
      slot === 'A'
        ? isActive
          ? 'border-emerald-500/70'
          : 'border-white/10'
        : isActive
          ? 'border-amber-500/70'
          : 'border-white/10';

    const cardKey = photo ? `card-${photo.id}` : 'card-empty';
    const isLocked = lockedSlot === slot;
    const roleLabel = isLocked
      ? 'Tham chiếu'
      : lockedSlot !== null
        ? 'Ảnh mới chụp'
        : `Ảnh ${slot}`;

    return (
      <motion.div
        key={canAnimateSwap ? cardKey : `slot-${slot}-${cardKey}`}
        layoutId={canAnimateSwap ? `compare-${cardKey}` : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.9 }}
        onClick={() => onSelectSlot(slot)}
        className={`relative flex-1 min-w-0 flex flex-col rounded-xl bg-[#111114] border ${borderClass} overflow-hidden transition-colors shadow-xl ${
          slot === 'A' ? 'z-20' : 'z-10'
        }`}
      >
        {/* Top bar inside pane (Left stays Ảnh A, Right stays Ảnh B) */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-3 mobile-landscape:px-2 py-1.5 sm:py-2 mobile-landscape:py-1 border-b border-white/10 bg-[#151519]">
          <div className="flex-1 min-w-0 overflow-hidden flex items-center gap-1.5 sm:gap-2">
            <span
              className={`text-[11px] sm:text-xs mobile-landscape:text-[11px] font-semibold truncate max-w-full shrink-0 ${
                slot === 'A' ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {roleLabel}
            </span>
            {photo && (
              <span className="min-w-0 text-[11px] sm:text-xs font-mono text-zinc-400 truncate">
                {photo.filename}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 mobile-landscape:gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLockSlot(slot);
              }}
              className={`inline-flex items-center gap-1 px-1.5 sm:px-2 mobile-landscape:px-1.5 py-1 mobile-landscape:py-0.5 text-[11px] sm:text-xs mobile-landscape:text-[11px] rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                isLocked
                  ? slot === 'A'
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                  : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
              }`}
            >
              {isLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              <span className="hidden sm:inline mobile-landscape:hidden">
                {isLocked ? `Đã khóa ${slot}` : `Khóa ${slot}`}
              </span>
              <span className="sm:hidden mobile-landscape:inline">{slot}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (slot === 'A') fileInputARef.current?.click();
                else fileInputBRef.current?.click();
              }}
              className="inline-flex items-center gap-1 px-1.5 sm:px-2 mobile-landscape:px-1.5 py-1 mobile-landscape:py-0.5 text-[11px] sm:text-xs mobile-landscape:text-[11px] rounded-md bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3 h-3" />
              <span className="hidden sm:inline mobile-landscape:hidden">Chọn từ máy</span>
              <span className="sm:hidden mobile-landscape:inline">Máy</span>
            </button>

            {photo && !photo.isOriginal && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDownloadOriginal(photo);
                }}
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 mobile-landscape:px-1.5 py-1 mobile-landscape:py-0.5 text-[11px] sm:text-xs mobile-landscape:text-[11px] rounded-md bg-rose-600/20 border border-rose-500/40 text-rose-200 hover:bg-rose-600/30 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span className="hidden sm:inline mobile-landscape:hidden">Tải file gốc</span>
                <span className="sm:hidden mobile-landscape:inline">Gốc</span>
              </button>
            )}
          </div>
        </div>

        {/* Viewport (pinch-to-zoom + pan touch-none for iPad) */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={onWheel}
          onDoubleClick={onDoubleClick}
          onContextMenu={(e) => e.preventDefault()}
          className={`relative flex-1 min-h-0 flex items-center justify-center bg-[#08080A] overflow-hidden select-none touch-none ${
            zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
          }`}
        >
          {photo ? (
            <img
              src={photo.url}
              alt={photo.filename}
              referrerPolicy="no-referrer"
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transition: dragging ? 'none' : 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="max-w-full max-h-full object-contain pointer-events-none"
            />
          ) : (
            <div className="text-center px-6 py-8">
              <p className="text-sm text-zinc-400">Chưa có ảnh ở khung {slot}</p>
              <p className="text-xs text-zinc-500 mt-1">
                Chọn ảnh từ dải filmstrip hoặc tải ảnh tham chiếu từ thiết bị.
              </p>
            </div>
          )}
        </div>

        {/* Unboxed EXIF Footer */}
        <div className="px-2.5 sm:px-3 mobile-landscape:px-2 py-1.5 sm:py-2 mobile-landscape:py-1 border-t border-white/10 bg-[#121216] flex items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-xs mobile-landscape:text-[10px] font-mono text-zinc-400 tabular-nums">
          {photo ? (
            <>
              <div className="flex-1 min-w-0 overflow-hidden flex items-center gap-1.5 sm:gap-2 mobile-landscape:gap-1 whitespace-nowrap">
                <span className="shrink-0">{photo.exif.iso}</span>
                <span aria-hidden="true" className="shrink-0">·</span>
                <span className="shrink-0">{photo.exif.aperture}</span>
                <span aria-hidden="true" className="shrink-0">·</span>
                <span className="shrink-0">{photo.exif.shutterSpeed}</span>
                <span aria-hidden="true" className="hidden sm:inline mobile-landscape:hidden">·</span>
                <span className="hidden sm:inline mobile-landscape:hidden truncate">
                  {photo.exif.focalLength}
                </span>
              </div>
              <span className="text-zinc-500 shrink-0 whitespace-nowrap">
                <span className="hidden sm:inline mobile-landscape:hidden">
                  {photo.isOriginal ? 'HD Gốc' : 'Preview Nhanh'} ·{' '}
                </span>
                <span className="sm:hidden mobile-landscape:inline">
                  {photo.isOriginal ? 'HD' : '⚡'} ·{' '}
                </span>
                {photo.sizeLabel}
              </span>
            </>
          ) : (
            <span>Chờ dữ liệu EXIF</span>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col p-2 sm:p-3 mobile-landscape:p-1.5">
      <input
        ref={fileInputARef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onImportExternal('A', f);
          e.target.value = '';
        }}
      />
      <input
        ref={fileInputBRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onImportExternal('B', f);
          e.target.value = '';
        }}
      />

      {/* Expanded Dual Panes with Floating Seam Swap & Conditional Reset Zoom */}
      <div className="relative flex-1 min-h-0 flex flex-col mobile-landscape:flex-row wide:flex-row gap-1.5 sm:gap-2.5 mobile-landscape:gap-1.5 items-stretch">
        {renderPane('A', photoA)}

        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-row mobile-landscape:flex-col wide:flex-col items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={handleSwapClick}
            aria-label="Đảo ảnh A và B"
            title="Đảo A / B"
            className="pointer-events-auto w-8 h-8 mobile-landscape:w-7 mobile-landscape:h-7 wide:w-9 wide:h-9 rounded-full bg-[#18181D]/92 backdrop-blur-md border border-white/20 text-zinc-100 hover:text-white hover:bg-[#24242C] hover:border-white/35 flex items-center justify-center shadow-xl transition-colors cursor-pointer"
          >
            <motion.span
              animate={{ rotate: swapCount * 180 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="inline-flex items-center justify-center"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 wide:w-4 wide:h-4 rotate-90 mobile-landscape:rotate-0 wide:rotate-0 transition-transform" />
            </motion.span>
          </button>

          {isZoomedOrPanned && (
            <button
              type="button"
              onClick={resetView}
              aria-label="Đặt lại thu phóng"
              title="Đặt lại thu phóng"
              className="pointer-events-auto w-8 h-8 mobile-landscape:w-7 mobile-landscape:h-7 wide:w-9 wide:h-9 rounded-full bg-white border border-white text-zinc-950 hover:bg-zinc-200 flex items-center justify-center shadow-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 wide:w-4 wide:h-4" />
            </button>
          )}
        </div>

        {renderPane('B', photoB)}
      </div>
    </div>
  );
};
