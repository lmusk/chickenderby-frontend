import React from 'react';

export function SunIcon({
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
      <path d="M7.99766 2.04135V1.59998M7.99766 14.4V13.9586M13.9563 7.99998H14.3977M1.59766 7.99998H2.03904M12.2114 3.78665L12.5235 3.47454M3.47176 12.5254L3.78386 12.2133M12.2114 12.2133L12.5235 12.5254M3.47176 3.47451L3.78386 3.78661M11.5201 7.97584C11.5201 9.92597 9.93917 11.5069 7.98904 11.5069C6.0389 11.5069 4.458 9.92597 4.458 7.97584C4.458 6.0257 6.0389 4.4448 7.98904 4.4448C9.93917 4.4448 11.5201 6.0257 11.5201 7.97584Z" stroke={color} strokeWidth="1.33333" strokeLinecap="round" />
    </svg>
  );
}
