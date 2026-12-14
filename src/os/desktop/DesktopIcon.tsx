import React, { useRef, useState } from 'react';
import { DesktopIconItem } from '@/shared/types/os';
import { useOSStore } from '@/state/useOSStore';
import { AppIcon } from '@/os/dock/AppIcons';

interface DesktopIconProps {
  icon: DesktopIconItem;
  darkDesktopInk: boolean;
}

export const DesktopIcon: React.FC<DesktopIconProps> = React.memo(({ icon, darkDesktopInk }) => {
  const isSelected = useOSStore((s) => s.selectedDesktopIconIds.includes(icon.id));
  const trashHasItems = useOSStore((s) => s.trashItems.length > 0);
  const selectDesktopIcon = useOSStore((s) => s.selectDesktopIcon);
  const openApp = useOSStore((s) => s.openApp);
  const moveDesktopIcon = useOSStore((s) => s.moveDesktopIcon);
  const moveIconToTrash = useOSStore((s) => s.moveIconToTrash);
  const openContextMenu = useOSStore((s) => s.openContextMenu);
  const resetDesktopIcons = useOSStore((s) => s.resetDesktopIcons);

  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    selectDesktopIcon(icon.id, e.shiftKey || e.metaKey || e.ctrlKey);

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: icon.position.x,
      origY: icon.position.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 5) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      setDragOffset({ x: dx, y: dy });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current) return;
    const { origX, origY, moved } = dragRef.current;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current = null;
    setDragOffset(null);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (moved) {
      moveDesktopIcon(icon.id, { x: origX + dx, y: origY + dy });
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    selectDesktopIcon(icon.id);
    openContextMenu(e.clientX, e.clientY, [
      {
        id: 'open',
        label: `Open "${icon.label}"`,
        onSelect: () => openApp(icon.appId),
      },
      { id: 'div-1', divider: true },
      ...(icon.appId !== 'trash'
        ? [
            {
              id: 'trash',
              label: 'Move to Trash',
              danger: true,
              onSelect: () => moveIconToTrash(icon.id),
            },
          ]
        : []),
      {
        id: 'clean-up',
        label: 'Clean Up Desktop',
        onSelect: () => resetDesktopIcons(),
      },
    ]);
  };

  const displayX = icon.position.x + (dragOffset?.x ?? 0);
  const displayY = icon.position.y + (dragOffset?.y ?? 0);

  return (
    <button
      type="button"
      data-testid={`desktop-icon-${icon.appId}`}
      aria-label={`Desktop icon ${icon.label}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onDoubleClick={(e) => {
        e.stopPropagation();
        openApp(icon.appId);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openApp(icon.appId);
        }
      }}
      onContextMenu={handleContextMenu}
      style={{
        transform: `translate3d(${displayX}px, ${displayY}px, 0)`,
        transition: dragOffset ? 'none' : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group absolute top-0 left-0 flex w-[84px] flex-col items-center gap-1 rounded-xl p-1.5 text-center focus-visible:outline-none ${
        isSelected
          ? darkDesktopInk
            ? 'bg-black/10 ring-1 ring-black/25 backdrop-blur-md'
            : 'bg-white/22 ring-1 ring-white/45 backdrop-blur-md'
          : darkDesktopInk
          ? 'hover:bg-black/5'
          : 'hover:bg-white/10'
      }`}
    >
      <div className="transition-transform duration-150 group-active:scale-95">
        <AppIcon
          appId={icon.appId}
          size={48}
          trashHasItems={icon.appId === 'trash' ? trashHasItems : false}
        />
      </div>
      <span
        className={`max-w-[78px] truncate rounded px-1.5 py-0.5 text-[11.5px] font-medium leading-tight tracking-[-0.01em] ${
          isSelected
            ? 'bg-[var(--accent-color)] text-white shadow-sm'
            : darkDesktopInk
            ? 'text-zinc-950 drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)]'
            : 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]'
        }`}
      >
        {icon.label}
      </span>
    </button>
  );
});

DesktopIcon.displayName = 'DesktopIcon';
