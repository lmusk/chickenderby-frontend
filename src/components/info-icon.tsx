import React from 'react';

export function InfoIcon({
  size = 15,
  color = '#FFF',
  onClick,
}: {
  size?: number
  color?: string
  onClick?: (e?: any) => void
}) {
  return (
    <svg onClick={onClick} width={size} height={size} viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.49996 12.8332C10.7083 12.8332 13.3333 10.2082 13.3333 6.99984C13.3333 3.7915 10.7083 1.1665 7.49996 1.1665C4.29163 1.1665 1.66663 3.7915 1.66663 6.99984C1.66663 10.2082 4.29163 12.8332 7.49996 12.8332Z" stroke={color} strokeWidth="0.883617" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 4.6665V7.58317" stroke={color} strokeWidth="0.883617" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.49658 9.33301H7.50182" stroke={color} strokeWidth="1.17816" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
