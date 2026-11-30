import React from 'react';
import { ArrowRight, CheckCircle2, History, Loader2, Wifi, WifiOff, X } from 'lucide-react';
import { SUPPORTED_CANON_CAMERAS } from '../data/canonCameras';
import type {
  CcapiDeviceInfo,
  ConnectionMode,
  ConnectionStatus,
  SavedCameraEndpoint,
} from '../types/tether';

interface ConnectViewProps {
  mode: ConnectionMode;
  connStatus: ConnectionStatus;
  cameraIp: string;
  cameraPort: string;
  onChangeIp: (ip: string) => void;
  onChangePort: (port: string) => void;
  onConnectCcapi: () => void;
  onDisconnect: () => void;
  onEnterStudio: () => void;
  deviceInfo: CcapiDeviceInfo | null;
  connError: string | null;
  recentEndpoints: SavedCameraEndpoint[];
  onSelectRecentEndpoint: (ip: string, port: string) => void;
  onRemoveRecentEndpoint: (ip: string, port: string) => void;
}

export const ConnectView: React.FC<ConnectViewProps> = ({
  mode,
  connStatus,
  cameraIp,
  cameraPort,
  onChangeIp,
  onChangePort,
  onConnectCcapi,
  onDisconnect,
  onEnterStudio,
  deviceInfo,
  connError,
  recentEndpoints,
  onSelectRecentEndpoint,
  onRemoveRecentEndpoint,
}) => {
  const isConnected = connStatus === 'connected';
  const isConnecting = connStatus === 'connecting';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConnectCcapi();
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-[#0A0A0B] p-3 sm:p-6 mobile-landscape:p-2.5 flex flex-col">
      <div className="w-full max-w-lg md:max-w-2xl lg:max-w-5xl my-auto mx-auto grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch">
        {/* Left: Primary CCAPI Connection Panel */}
        <div className="lg:col-span-7 rounded-xl bg-[#121215] border border-white/10 p-4 sm:p-8 mobile-landscape:p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-4">
              <span className="text-[11px] sm:text-xs font-mono text-rose-400">
                Canon Camera Control API (CCAPI)
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono shrink-0 ${
                  isConnected
                    ? 'text-emerald-400'
                    : connStatus === 'error'
                      ? 'text-rose-400'
                      : 'text-zinc-500'
                }`}
              >
                {isConnected ? (
                  <Wifi className="w-3.5 h-3.5" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
                <span>
                  {isConnected
                    ? mode === 'ccapi'
                      ? 'Đã kết nối CCAPI'
                      : 'Đã kết nối Test'
                    : isConnecting
                      ? 'Đang kết nối...'
                      : 'Chưa kết nối'}
                </span>
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl mobile-landscape:text-lg font-bold text-white tracking-tight mt-1.5 sm:mt-2 mobile-landscape:mt-1">
              Kết nối Wi-Fi với máy ảnh Canon
            </h1>
            <p className="text-xs sm:text-sm mobile-landscape:text-[11px] text-zinc-400 leading-relaxed mt-1 sm:mt-2 mobile-landscape:mt-0.5">
              Hỗ trợ toàn bộ các dòng Canon EOS R, EOS M, DSLR và PowerShot có CCAPI.
            </p>

            {isConnected ? (
              <div className="mt-4 sm:mt-6 mobile-landscape:mt-3 rounded-xl bg-[#18181D] border border-emerald-500/30 p-3.5 sm:p-4 mobile-landscape:p-3 space-y-3 sm:space-y-4 mobile-landscape:space-y-2.5">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {deviceInfo?.productname || 'Canon EOS'}
                    </div>
                    <div className="text-xs font-mono text-zinc-400 mt-0.5 sm:mt-1 tabular-nums break-all">
                      {`IP ${cameraIp}:${cameraPort} · Firmware ${deviceInfo?.firmwareversion || '1.x'}`}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={onEnterStudio}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 mobile-landscape:py-2 text-sm font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
                  >
                    <span>Mở Tether Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onDisconnect}
                    className="px-4 py-2.5 mobile-landscape:py-2 text-sm font-medium rounded-lg border border-white/15 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Ngắt kết nối
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 sm:mt-6 mobile-landscape:mt-2.5 space-y-3.5 sm:space-y-4 mobile-landscape:space-y-2.5"
              >
                <div className="grid grid-cols-[minmax(0,1fr)_86px] sm:grid-cols-3 gap-2 sm:gap-3">
                  <div className="sm:col-span-2 min-w-0">
                    <label
                      htmlFor="ccapi-ip"
                      className="block text-xs mobile-landscape:text-[11px] font-medium text-zinc-300 mb-1 sm:mb-1.5"
                    >
                      Địa chỉ IP máy ảnh
                    </label>
                    <input
                      id="ccapi-ip"
                      type="text"
                      inputMode="decimal"
                      list="recent-camera-ips"
                      value={cameraIp}
                      onChange={(e) => onChangeIp(e.target.value)}
                      placeholder="192.168.1.2"
                      autoComplete="off"
                      className="w-full px-3 sm:px-3.5 py-2.5 mobile-landscape:py-1.5 text-base sm:text-sm font-mono rounded-lg bg-[#1A1A1F] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-rose-500"
                    />
                    {recentEndpoints.length > 0 && (
                      <datalist id="recent-camera-ips">
                        {recentEndpoints.map((ep) => (
                          <option
                            key={`${ep.ip}:${ep.port}`}
                            value={ep.ip}
                            label={ep.cameraName ? `${ep.cameraName} (:${ep.port})` : `Port ${ep.port}`}
                          />
                        ))}
                      </datalist>
                    )}
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="ccapi-port"
                      className="block text-xs mobile-landscape:text-[11px] font-medium text-zinc-300 mb-1 sm:mb-1.5"
                    >
                      Cổng (Port)
                    </label>
                    <input
                      id="ccapi-port"
                      type="text"
                      inputMode="numeric"
                      value={cameraPort}
                      onChange={(e) => onChangePort(e.target.value)}
                      placeholder="8080"
                      autoComplete="off"
                      className="w-full px-3 sm:px-3.5 py-2.5 mobile-landscape:py-1.5 text-base sm:text-sm font-mono rounded-lg bg-[#1A1A1F] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-rose-500"
                    />
                  </div>
                </div>

                {recentEndpoints.length > 0 && (
                  <div className="space-y-1.5 sm:space-y-2 mobile-landscape:space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                      <History className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span>Địa chỉ IP đã dùng gần đây</span>
                    </div>
                    <div className="flex flex-nowrap sm:flex-wrap mobile-landscape:flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto sm:overflow-visible mobile-landscape:overflow-x-auto pb-0.5 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {recentEndpoints.map((ep) => {
                        const isSelected =
                          cameraIp.trim() === ep.ip && (cameraPort.trim() || '8080') === ep.port;
                        return (
                          <div
                            key={`${ep.ip}:${ep.port}`}
                            className={`inline-flex items-center shrink-0 rounded-lg border transition-colors ${
                              isSelected
                                ? 'bg-rose-500/15 border-rose-500/50 text-white'
                                : 'bg-[#1A1A1F] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onSelectRecentEndpoint(ep.ip, ep.port)}
                              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 mobile-landscape:py-1 text-xs mobile-landscape:text-[11px] font-mono tabular-nums whitespace-nowrap cursor-pointer"
                            >
                              <span>{`${ep.ip}:${ep.port}`}</span>
                              {ep.cameraName && (
                                <span className="font-sans text-[11px] text-zinc-400 truncate max-w-[120px] sm:max-w-[140px]">
                                  · {ep.cameraName}
                                </span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveRecentEndpoint(ep.ip, ep.port)}
                              aria-label={`Xoá gợi ý ${ep.ip}:${ep.port}`}
                              title="Xoá khỏi gợi ý"
                              className="pr-2 pl-1 py-1.5 mobile-landscape:py-1 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {connError && (
                  <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs mobile-landscape:text-[11px] text-rose-300 leading-relaxed">
                    {connError.replace(/^(?:failed to fetch|fetch failed)\.?\s*/i, '') ||
                      'Hãy đảm bảo máy ảnh Canon đã bật Camera Control API và dùng chung mạng Wi-Fi.'}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isConnecting || !cameraIp.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 mobile-landscape:py-2 text-sm font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {isConnecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang kiểm tra kết nối CCAPI...</span>
                    </>
                  ) : (
                    <>
                      <Wifi className="w-4 h-4" />
                      <span>Kết nối máy ảnh Canon</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Setup Guide + Supported Canon Models (Hidden on Mobile Portrait & Landscape) */}
        <div className="hidden md:flex mobile-landscape:hidden lg:col-span-5 rounded-xl bg-[#121215] border border-white/10 p-4 sm:p-6 flex-col justify-start">
          <h2 className="text-sm font-semibold text-white">
            Thiết bị Canon hỗ trợ CCAPI
          </h2>
          <p className="text-xs mobile-landscape:text-[11px] text-zinc-400 mt-1 leading-relaxed">
            Bật <strong className="text-zinc-200">Menu → Wireless communication → Camera Control API</strong> và kết nối cùng mạng Wi-Fi trước khi bấm kết nối.
          </p>

          <div className="mt-3 sm:mt-4 mobile-landscape:mt-2.5 space-y-2.5 sm:space-y-3 mobile-landscape:space-y-2">
            {SUPPORTED_CANON_CAMERAS.map((group) => (
              <div
                key={group.series}
                className="pb-2.5 sm:pb-3 mobile-landscape:pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
              >
                <div className="text-xs mobile-landscape:text-[11px] font-mono text-rose-400 mb-0.5 sm:mb-1">
                  {group.series}
                </div>
                <p className="text-xs mobile-landscape:text-[11px] text-zinc-300 leading-relaxed">
                  {group.models.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
