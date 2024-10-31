import React, { useEffect, useRef, useState } from 'react';
import './style.css';

export function AnimatedInput({
  label,
  value,
  onChange,
}: {
  label: string,
  value: string,
  onChange?: (value?: string) => void;
}) {
  const ref = useRef<any>();
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (focused) {
      setTimeout(() => {
        ref.current?.focus();
      }, 200);
    }
  }, [focused]);

  const onFocus = () => {
    setFocused(true);
    setTimeout(() => {
      ref.current?.focus();
    }, 200);
  };

  return (
    <div className="animated-input-wrap">
      <div className={`animated-input-label ${focused || value ? 'focused' : ''}`} onClick={() => onFocus()}>
        {label}
      </div>
      <input
        ref={ref}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
