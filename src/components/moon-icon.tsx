import React from 'react';

export function MoonIcon({
  size = 16,
  color = '#FFF',
  onClick,
}: {
  size?: number
  color?: string
  onClick?: () => void
}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
      <path d="M14.3976 9.75977C13.7961 9.94219 13.1579 10.0403 12.4968 10.0403C8.88479 10.0403 5.95668 7.11218 5.95668 3.50018C5.95668 2.83937 6.05468 2.20145 6.23695 1.60016C3.552 2.41441 1.59766 4.90885 1.59766 7.85975C1.59766 11.4718 4.52576 14.3999 8.13776 14.3999C11.089 14.3999 13.5836 12.4451 14.3976 9.75977Z" stroke={color} strokeWidth="1.33333" strokeLinejoin="round" />
    </svg>
  );
}
