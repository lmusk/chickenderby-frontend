import React, { useState } from 'react';

export function HuhButton({
  x,
  y,
  width,
  height,
  ratio,
  disabled,
  flipped,
  images,
  onClick,
}: {
  x: number,
  y: number,
  width: number,
  height: number,
  ratio: number
  disabled?: boolean,
  flipped?: boolean
  onClick?: () => void
  images: {
    default: any,
    active: any,
    disabled: any
  }
}) {
  const [active, setActive] = useState(false);
  return (
    <div
      className="huh-button"
      onTouchStart={() => !disabled && setActive(true)}
      onTouchEnd={() => !disabled && setActive(false)}
      onMouseDown={() => !disabled && setActive(true)}
      onMouseLeave={() => !disabled && setActive(false)}
      onMouseUp={() => !disabled && setActive(false)}
      onClick={() => !disabled && onClick && onClick()}
      style={{
        width: width * ratio,
        height: height * ratio,
        left: x * ratio,
        top: y * ratio,
      }}
    >
      <img draggable={false} className={flipped ? 'flipped' : ''} src={disabled ? images.disabled : active ? images.active : images.default} alt="" />
    </div>
  );
}
