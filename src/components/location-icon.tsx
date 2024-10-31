import React from 'react';

export function LocationIcon({
  size = 24,
  color = '#FFF',
  onClick,
}: {
  size?: number
  color?: string
  onClick?: () => void
}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 25" fill="none">
      <path d="M11.9994 22.0999C11.9994 22.0999 19.5124 15.4216 19.5124 10.4129C19.5124 6.26361 16.1487 2.8999 11.9994 2.8999C7.85003 2.8999 4.48633 6.26361 4.48633 10.4129C4.48633 15.4216 11.9994 22.0999 11.9994 22.0999Z" stroke={color} strokeWidth="2" />
      <path d="M14.3997 10.1001C14.3997 11.4255 13.3252 12.5001 11.9997 12.5001C10.6742 12.5001 9.59968 11.4255 9.59968 10.1001C9.59968 8.77457 10.6742 7.70005 11.9997 7.70005C13.3252 7.70005 14.3997 8.77457 14.3997 10.1001Z" stroke={color} strokeWidth="2" />
    </svg>
  );
}
