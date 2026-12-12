import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SnapZone, WindowState } from '../../types/os';
import { MENU_BAR_HEIGHT, clampWindowBounds, useOSStore } from '../../store/useOSStore';
import { getDockIconRect } from '../../utils/dockRegistry';

interface AppWindowProps {
  win: WindowState;
  isActive: boolean;
  reducedMotion: boolean;
  onSnapPreview: (zone: SnapZone) => void;
  children: React.ReactNode;
}

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const MACOS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const AppWindow: React.FC<AppWindowProps> = React.memo(
  ({ win, isActive, reducedMotion, onSnapPreview, children }) => {
    const focusWindow = useOSStore((s) => s.focusWindow);
    const closeWindow = useOSStore((s) => s.closeWindow);
    const minimizeWindow = useOSStore((s) => s.minimizeWindow);
    const toggleMaximizeWindow = useOSStore((s) => s.toggleMaximizeWindow);
    const updateWindowBounds = useOSStore((s) => s.updateWindowBounds);
    const snapWindow = useOSStore((s) => s.snapWindow);
    const openContextMenu = useOSStore((s) => s.openContextMenu);
    const windowSnapping = useOSStore((s) => s.settings.windowSnapping);
    const animationsEnabled = useOSStore((s) => s.settings.animationsEnabled);

    const [liveBounds, setLiveBounds] = useState<{
      x: number;
      y: number;
      width: number;
      height: number;
    } | null>(null);
    const [isInteracting, setIsInteracting] = useState(false);

    const interactionRef = useRef<{
      type: 'drag' | 'resize';
      dir?: ResizeDirection;
      startX: number;
      startY: number;
      origX: number;
      origY: number;
      origW: number;
      origH: number;
      snapZone: SnapZone;
    } | null>(null);

    const rafRef = useRef<number>(0);

    useEffect(() => {
      return () => cancelAnimationFrame(rafRef.current);
    }, []);

    const currentX = liveBounds?.x ?? win.position.x;
    const currentY = liveBounds?.y ?? win.position.y;
    const currentW = liveBounds?.width ?? win.size.width;
    const currentH = liveBounds?.height ?? win.size.height;

    const getSnapZoneFromPointer = (clientX: number, clientY: number): SnapZone => {
      if (!windowSnapping) return null;
      const vw = window.innerWidth;
      if (clientY <= MENU_BAR_HEIGHT + 12) return 'maximize';
      if (clientX <= 16) return 'left';
      if (clientX >= vw - 16) return 'right';
      return null;
    };

    const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      if ((e.target as HTMLElement).closest('button')) return;
      e.stopPropagation();
      focusWindow(win.appId);

      const el = e.currentTarget;
      el.setPointerCapture(e.pointerId);
      setIsInteracting(true);

      interactionRef.current = {
        type: 'drag',
        startX: e.clientX,
        startY: e.clientY,
        origX: currentX,
        origY: currentY,
        origW: currentW,
        origH: currentH,
        snapZone: null,
      };
    };

    const startResize = (dir: ResizeDirection) => (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      focusWindow(win.appId);

      e.currentTarget.setPointerCapture(e.pointerId);
      setIsInteracting(true);

      interactionRef.current = {
        type: 'resize',
        dir,
        startX: e.clientX,
        startY: e.clientY,
        origX: currentX,
        origY: currentY,
        origW: currentW,
        origH: currentH,
        snapZone: null,
      };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const active = interactionRef.current;
      if (!active) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!interactionRef.current) return;
        const dx = clientX - active.startX;
        const dy = clientY - active.startY;

        if (active.type === 'drag') {
          const clamped = clampWindowBounds(
            { x: active.origX + dx, y: active.origY + dy },
            { width: active.origW, height: active.origH },
            win.minSize
          );
          setLiveBounds({
            x: clamped.position.x,
            y: clamped.position.y,
            width: clamped.size.width,
            height: clamped.size.height,
          });
          const zone = getSnapZoneFromPointer(clientX, clientY);
          if (zone !== active.snapZone) {
            active.snapZone = zone;
            onSnapPreview(zone);
          }
          return;
        }

        const dir = active.dir!;
        let nextX = active.origX;
        let nextY = active.origY;
        let nextW = active.origW;
        let nextH = active.origH;

        if (dir.includes('e')) {
          nextW = Math.max(win.minSize.width, active.origW + dx);
        }
        if (dir.includes('s')) {
          nextH = Math.max(win.minSize.height, active.origH + dy);
        }
        if (dir.includes('w')) {
          const candidateW = active.origW - dx;
          if (candidateW >= win.minSize.width) {
            nextW = candidateW;
            nextX = active.origX + dx;
          } else {
            nextW = win.minSize.width;
            nextX = active.origX + (active.origW - win.minSize.width);
          }
        }
        if (dir.includes('n')) {
          const candidateH = active.origH - dy;
          const maxUpY = MENU_BAR_HEIGHT;
          if (candidateH >= win.minSize.height) {
            const proposedY = active.origY + dy;
            if (proposedY >= maxUpY) {
              nextY = proposedY;
              nextH = candidateH;
            } else {
              nextY = maxUpY;
              nextH = active.origY + active.origH - maxUpY;
            }
          } else {
            nextH = win.minSize.height;
            nextY = active.origY + (active.origH - win.minSize.height);
          }
        }

        setLiveBounds({ x: nextX, y: nextY, width: nextW, height: nextH });
      });
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      const active = interactionRef.current;
      if (!active) return;

      cancelAnimationFrame(rafRef.current);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }

      const finalZone = active.type === 'drag' ? active.snapZone : null;
      const finalBounds = liveBounds;
      interactionRef.current = null;
      setIsInteracting(false);
      setLiveBounds(null);
      onSnapPreview(null);

      if (finalZone) {
        snapWindow(win.appId, finalZone);
      } else if (finalBounds) {
        updateWindowBounds(
          win.appId,
          { x: finalBounds.x, y: finalBounds.y },
          { width: finalBounds.width, height: finalBounds.height }
        );
      }
    };

    const handleTitleContextMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      focusWindow(win.appId);
      openContextMenu(e.clientX, e.clientY, [
        {
          id: 'ctx-min',
          label: 'Minimize',
          shortcut: '⌘M',
          onSelect: () => minimizeWindow(win.appId),
        },
        {
          id: 'ctx-zoom',
          label: win.isMaximized ? 'Restore Size' : 'Zoom / Maximize',
          onSelect: () => toggleMaximizeWindow(win.appId),
        },
        { id: 'ctx-div', divider: true },
        {
          id: 'ctx-left',
          label: 'Tile Window to Left',
          onSelect: () => snapWindow(win.appId, 'left'),
        },
        {
          id: 'ctx-right',
          label: 'Tile Window to Right',
          onSelect: () => snapWindow(win.appId, 'right'),
        },
        { id: 'ctx-div2', divider: true },
        {
          id: 'ctx-close',
          label: 'Close Window',
          shortcut: '⌘W',
          danger: true,
          onSelect: () => closeWindow(win.appId),
        },
      ]);
    };

    // Compute live vector from window center to its Dock icon center for Genie/Scale trajectories
    const dockRect = getDockIconRect(win.appId);
    const winCenterX = currentX + currentW / 2;
    const winCenterY = currentY + currentH / 2;
    const dockDeltaX = dockRect ? dockRect.left + dockRect.width / 2 - winCenterX : 0;
    const dockDeltaY = dockRect ? dockRect.top + dockRect.height / 2 - winCenterY : 260;

    const useInstant = reducedMotion || !animationsEnabled;

    return (
      <motion.section
        role="dialog"
        aria-label={win.title}
        data-testid={`window-${win.appId}`}
        data-active={isActive}
        aria-hidden={win.isMinimized}
        onPointerDown={() => {
          if (!isActive) focusWindow(win.appId);
        }}
        onClick={(e) => e.stopPropagation()}
        initial={
          useInstant
            ? { opacity: 1, scaleX: 1, scaleY: 1, x: 0, y: 0 }
            : {
              opacity: 0,
              scaleX: 0.16,
              scaleY: 0.2,
              x: dockDeltaX,
              y: dockDeltaY,
              left: currentX,
              top: currentY,
              width: currentW,
              height: currentH,
            }
        }
        animate={
          win.isMinimized
            ? {
              opacity: useInstant ? 0 : [1, 1, 0.85, 0],
              scaleX: 0.08,
              scaleY: 0.14,
              x: dockDeltaX,
              y: dockDeltaY,
              left: currentX,
              top: currentY,
              width: currentW,
              height: currentH,
            }
            : {
              opacity: 1,
              scaleX: 1,
              scaleY: 1,
              x: 0,
              y: 0,
              left: currentX,
              top: currentY,
              width: currentW,
              height: currentH,
            }
        }
        exit={
          useInstant
            ? { opacity: 0 }
            : {
              opacity: 0,
              scaleX: 0.93,
              scaleY: 0.93,
              y: 8,
              transition: { duration: 0.16, ease: MACOS_EASE },
            }
        }
        transition={
          useInstant || isInteracting
            ? { duration: 0 }
            : win.isMinimized
              ? { duration: 0.34, ease: [0.4, 0, 0.2, 1] }
              : {
                type: 'spring',
                stiffness: 330,
                damping: 30,
                mass: 0.88,
              }
        }
        style={{
          zIndex: win.zIndex,
          pointerEvents: win.isMinimized ? 'none' : 'auto',
          transformOrigin: 'center center',
        }}
        className={`liquid-glass-window fixed flex flex-col overflow-hidden rounded-[16px] ${isActive ? '' : 'is-inactive opacity-[0.96]'
          }`}
      >
        {/* Title Bar */}
        <div
          data-testid={`window-titlebar-${win.appId}`}
          onPointerDown={startDrag}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onDoubleClick={() => toggleMaximizeWindow(win.appId)}
          onContextMenu={handleTitleContextMenu}
          className="flex h-10 shrink-0 cursor-grab items-center justify-between border-b border-[var(--glass-border)] px-3.5 active:cursor-grabbing"
        >
          {/* Traffic-Light Controls */}
          <div className="group/lights flex items-center gap-2">
            <button
              type="button"
              aria-label={`Close ${win.title}`}
              data-testid={`close-${win.appId}`}
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(win.appId);
              }}
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border border-black/15 transition-colors ${isActive || isInteracting
                  ? 'bg-[#FF5F57]'
                  : 'bg-zinc-400/55 group-hover/lights:bg-[#FF5F57]'
                }`}
            >
              <span className="text-[9px] font-bold leading-none text-black/70 opacity-0 transition-opacity group-hover/lights:opacity-100">
                ×
              </span>
            </button>

            <button
              type="button"
              aria-label={`Minimize ${win.title}`}
              data-testid={`minimize-${win.appId}`}
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(win.appId);
              }}
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border border-black/15 transition-colors ${isActive || isInteracting
                  ? 'bg-[#FEBC2E]'
                  : 'bg-zinc-400/55 group-hover/lights:bg-[#FEBC2E]'
                }`}
            >
              <span className="text-[10px] font-bold leading-none text-black/70 opacity-0 transition-opacity group-hover/lights:opacity-100">
                –
              </span>
            </button>

            <button
              type="button"
              aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              data-testid={`maximize-${win.appId}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleMaximizeWindow(win.appId);
              }}
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border border-black/15 transition-colors ${isActive || isInteracting
                  ? 'bg-[#28C840]'
                  : 'bg-zinc-400/55 group-hover/lights:bg-[#28C840]'
                }`}
            >
              <span className="text-[10px] font-bold leading-none text-black/70 opacity-0 transition-opacity group-hover/lights:opacity-100">
                +
              </span>
            </button>
          </div>

          <h2 className="pointer-events-none truncate px-4 text-[13px] font-semibold tracking-[-0.01em] text-[var(--text-primary)] opacity-90">
            {win.title}
          </h2>

          <div className="w-12" aria-hidden="true" />
        </div>

        {/* Window Content */}
        <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>

        {/* 8-Way Resize Handles */}
        {!win.isMaximized && (
          <>
            <div
              onPointerDown={startResize('n')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute top-0 right-3 left-3 h-1.5 cursor-ns-resize"
            />
            <div
              onPointerDown={startResize('s')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute right-3 bottom-0 left-3 h-1.5 cursor-ns-resize"
            />
            <div
              onPointerDown={startResize('w')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute top-3 bottom-3 left-0 w-1.5 cursor-ew-resize"
            />
            <div
              onPointerDown={startResize('e')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute top-3 right-0 bottom-3 w-1.5 cursor-ew-resize"
            />
            <div
              onPointerDown={startResize('nw')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute top-0 left-0 h-3 w-3 cursor-nwse-resize"
            />
            <div
              onPointerDown={startResize('ne')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute top-0 right-0 h-3 w-3 cursor-nesw-resize"
            />
            <div
              onPointerDown={startResize('sw')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute bottom-0 left-0 h-3 w-3 cursor-nesw-resize"
            />
            <div
              onPointerDown={startResize('se')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              data-testid={`resize-se-${win.appId}`}
              className="absolute right-0 bottom-0 h-3.5 w-3.5 cursor-nwse-resize"
            />
          </>
        )}
      </motion.section>
    );
  }
);

AppWindow.displayName = 'AppWindow';
