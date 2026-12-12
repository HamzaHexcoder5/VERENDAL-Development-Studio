import { useEffect, useId, useRef, useState } from 'react';

const TYPES = ['Software', 'AI/Automation', 'Design', 'Growth', 'IT/Systems', 'Cloud/DevOps', 'Other'];

export default function ProjectTypeSelect({ id, name = 'topic', labelledBy }) {
  const uid = useId().replace(/:/g, '');
  const buttonId = id ?? `${uid}-trigger`;
  const menuId = `${uid}-menu`;
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, TYPES.indexOf(selected)));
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
      setSelected('');
      setOpen(false);
    };
    form.addEventListener('reset', onReset);
    return () => form.removeEventListener('reset', onReset);
  }, []);

  const choose = (type) => {
    setSelected(type);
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
      setActive((index) => Math.min(TYPES.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActive(TYPES.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(TYPES[active]);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className="budget" data-open={open} ref={rootRef}>
      <select
        className="visually-hidden"
        name={name}
        value={selected}
        required
        tabIndex={-1}
        aria-hidden="true"
        onChange={() => {}}
        onInvalid={(event) => {
          event.preventDefault();
          buttonRef.current?.focus();
        }}
      >
        <option value="">Choose one</option>
        {TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
      </select>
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
        <span id={`${uid}-value`}>{selected || 'Choose one'}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" /></svg>
      </button>
      {open ? (
        <ul className="budget__menu" id={menuId} role="listbox" aria-labelledby={labelledBy}>
          {TYPES.map((type, index) => (
            <li
              key={type}
              id={`${uid}-option-${index}`}
              role="option"
              aria-selected={selected === type}
              className={`budget__option${index === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(type)}
            >
              <span>{type}</span>
              {selected === type ? <span className="budget__check" aria-hidden="true" /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
