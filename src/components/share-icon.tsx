import React from "react";

export function ShareIcon({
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
          d="M21.5001 11.959L11.9001 5.60001L11.9001 9.20001C3.49988 11 3.49988 19.4 3.49988 19.4C3.49988 19.4 7.09988 14.6 11.9001 15.2L11.9001 18.92L21.5001 11.959Z"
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
