import { useEffect, useId, useRef, useState } from 'react';

const OPTIONS = [
  { value: '', label: 'Prefer not to say' },
  { value: '$100 – $500', label: '$100 – $500' },
  { value: '$500 – $1,000', label: '$500 – $1,000' },
  { value: '$1,000 – $2,500', label: '$1,000 – $2,500' },
  { value: '$2,500 – $5,000', label: '$2,500 – $5,000' },
  { value: 'Not sure yet', label: 'Not sure yet' },
];

export default function BudgetSelect({ id, name = 'budget', labelledBy }) {
  const uid = useId().replace(/:/g, '');
  const buttonId = id ?? `${uid}-trigger`;
  const menuId = `${uid}-menu`;
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(OPTIONS[0]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, OPTIONS.findIndex((option) => option.value === selected.value)));
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onDocumentKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onDocumentKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onDocumentKey);
    };
  }, [open, selected]);

  useEffect(() => {
    const form = rootRef.current?.closest('form');
    if (!form) return undefined;
    const onReset = () => {
      setSelected(OPTIONS[0]);
      setOpen(false);
    };
    form.addEventListener('reset', onReset);
    return () => form.removeEventListener('reset', onReset);
  }, []);

  const choose = (option) => {
    setSelected(option);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (event) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => Math.min(OPTIONS.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActive(OPTIONS.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(OPTIONS[active]);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className="budget" data-open={open} ref={rootRef}>
      <input type="hidden" name={name} value={selected.value} readOnly />
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        className="m-field budget__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-labelledby={`${labelledBy} ${uid}-value`}
        aria-activedescendant={open ? `${uid}-option-${active}` : undefined}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onKeyDown}
      >
        <span id={`${uid}-value`}>{selected.label}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" /></svg>
      </button>
      {open ? (
        <ul className="budget__menu" id={menuId} role="listbox" aria-labelledby={labelledBy}>
          {OPTIONS.map((option, index) => (
            <li
              key={option.label}
              id={`${uid}-option-${index}`}
              role="option"
              aria-selected={selected.value === option.value}
              className={`budget__option${index === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
            >
              <span>{option.label}</span>
              {selected.value === option.value ? <span className="budget__check" aria-hidden="true" /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
