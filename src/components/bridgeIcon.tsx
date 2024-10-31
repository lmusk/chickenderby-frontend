import React from 'react';

export function BridgeIcon({ color = '#c6c6c6' }: { color: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="133" height="214" viewBox="0 0 133 214">
      <defs>
        <style />
      </defs>
      <path fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={11} fillRule="evenodd" d="M26,63.129L66.129,23l40.128,40.129" />
      <path fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={11} fillRule="evenodd" d="M26,144.027l40.129,40.129,40.128-40.129" />
      <path fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={11} fillRule="evenodd" d="M66,23V184" />
    </svg>
  );
}
