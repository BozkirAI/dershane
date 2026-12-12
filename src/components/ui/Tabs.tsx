import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
  icon?: ReactNode;
  disabled?: boolean;
  content?: ReactNode;
}

export interface TabsProps {
  items: readonly TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  ariaLabel?: string;
  className?: string;
  /** Hide built-in panel area when caller renders content separately. */
  hidePanel?: boolean;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  ariaLabel = 'Sekmeler',
  className = '',
  hidePanel = false,
}: TabsProps) {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? '';
  const [internalValue, setInternalValue] = useState<string>(
    defaultValue ?? firstEnabled,
  );

  const activeId = value ?? internalValue;
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const selectTab = (id: string) => {
    if (value === undefined) {
      setInternalValue(id);
    }
    onChange?.(id);
  };

  const focusEnabledFrom = (startIndex: number, step: 1 | -1) => {
    const count = items.length;
    for (let offset = 0; offset < count; offset += 1) {
      const idx = (startIndex + offset * step + count) % count;
      const item = items[idx];
      if (item && !item.disabled) {
        selectTab(item.id);
        tabRefs.current[idx]?.focus();
        return;
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        focusEnabledFrom(index + 1, 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        focusEnabledFrom(index - 1, -1);
        break;
      case 'Home':
        event.preventDefault();
        focusEnabledFrom(0, 1);
        break;
      case 'End':
        event.preventDefault();
        focusEnabledFrom(items.length - 1, -1);
        break;
      default:
        break;
    }
  };

  const hasPanelContent =
    !hidePanel && items.some((item) => item.content !== undefined);

  return (
    <div className={['ds-tabs', className].filter(Boolean).join(' ')}>
      <div className="ds-tablist" role="tablist" aria-label={ariaLabel}>
        {items.map((item, index) => {
          const isSelected = item.id === activeItem?.id;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={hasPanelContent ? panelId : undefined}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              className="ds-tab"
              onClick={() => selectTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {item.icon ? (
                <span className="ds-btn-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span>{item.label}</span>
              {item.badge !== undefined ? (
                <span className="ds-tab-badge">{item.badge}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {hasPanelContent && activeItem ? (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className="ds-tabpanel"
        >
          {activeItem.content}
        </div>
      ) : null}
    </div>
  );
}
