import React from "react";

export function DropDownIcon({
  size = 29,
  color = "#FFF",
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
      viewBox="0 0 29 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_426_6964)">
        <path
          d="M16.8 9.59999L12 14.4L7.20005 9.59999"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_426_6964">
          <rect
            width="24"
            height="24"
            fill="white"
            transform="translate(2.02539 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
