import React from 'react';

export function PenIcon({
  size = 30,
  color = '#459EFF',
  onClick,
}: {
  size?: number;
  color?: string;
  onClick?: () => void;
}) {
  return (
    <svg
      onClick={onClick}
      width={size}
      height={size}
      viewBox="0 0 31 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.5487 5.6441L5.88195 17.3075C5.43237 17.7569 5.00528 18.6334 4.91536 19.2626L4.28594 23.7122C4.06115 25.3302 5.1851 26.4539 6.80362 26.2292L11.2545 25.5999C11.8839 25.51 12.7607 25.083 13.2102 24.6336L24.877 12.9702C26.8777 10.9701 27.8443 8.63298 24.877 5.66657C21.9098 2.67769 19.5719 3.62155 17.5487 5.6441Z"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8843 7.30707C16.8734 10.8353 19.6383 13.6219 23.1901 14.6107"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
