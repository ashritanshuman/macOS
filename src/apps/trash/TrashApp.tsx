import React from 'react';
import { FileText, RotateCcw, Trash2 } from 'lucide-react';
import { useOSStore } from '@/state/useOSStore';
import { AppIcon } from '@/os/dock/AppIcons';

const TrashApp: React.FC = () => {
  const trashItems = useOSStore((s) => s.trashItems);
  const restoreTrashItem = useOSStore((s) => s.restoreTrashItem);
  const restoreAllTrash = useOSStore((s) => s.restoreAllTrash);
  const emptyTrash = useOSStore((s) => s.emptyTrash);

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-[var(--glass-border)] px-4 py-2.5">
        <span className="text-[12.5px] text-[var(--text-secondary)]">
          {trashItems.length} item{trashItems.length === 1 ? '' : 's'} in Trash
        </span>
        <div className="flex items-center gap-2">
          {trashItems.length > 0 && (
            <>
              <button
                type="button"
                onClick={restoreAllTrash}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-[12px] font-medium hover:bg-[var(--surface-hover)]"
              >
                <RotateCcw size={13} /> Restore All
              </button>
              <button
                type="button"
                onClick={emptyTrash}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/15 px-2.5 py-1 text-[12px] font-medium text-red-400 hover:bg-red-500/25"
              >
                <Trash2 size={13} /> Empty Trash
              </button>
            </>
          )}
        </div>
      </div>

      {/* Trash Contents */}
      <div className="mac-scroll flex-1 overflow-y-auto p-5">
        {trashItems.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-[var(--text-muted)]">
            <Trash2 size={36} className="mb-2 opacity-45" />
            <p className="text-[14px] font-medium">Trash is Empty</p>
            <p className="mt-1 text-[12px]">
              Right-click any desktop shortcut and choose “Move to Trash” to test restoring items.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {trashItems.map((item) => (
              <div
                key={item.id}
                className="liquid-glass-pill flex items-center justify-between gap-4 rounded-2xl p-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.iconAppId ? (
                    <AppIcon appId={item.iconAppId} size={36} />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
                      <FileText size={18} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-semibold">{item.name}</div>
                    <div className="truncate text-[12px] text-[var(--text-muted)]">
                      {item.description} · {item.deletedAt}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => restoreTrashItem(item.id)}
                  className="shrink-0 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12px] font-medium text-white"
                >
                  Put Back
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrashApp;
