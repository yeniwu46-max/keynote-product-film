import React from 'react';
const paths = {
  book: 'M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17l-7-4-7 4V4Z',
  file: 'M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v6h5M8 12h7M8 16h5',
  stack: 'M3 7l9-5 9 5-9 5-9-5ZM3 12l9 5 9-5M3 17l9 5 9-5',
  plus: 'M12 4v16M4 12h16',
  pen: 'M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16l-1 5ZM14 6l4 4',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  close: 'M5 5l14 14M19 5L5 19',
  play: 'M7 4l12 8-12 8Z',
  arrow: 'M5 19L19 5M7 5h12v12',
  quote: 'M4 6h6v6l-3 6H4l2-6H4ZM14 6h6v6l-3 6h-3l2-6h-2Z',
  feather: 'M4 20L16 8M7 17V9l6-6q5-3 8 1t-1 8l-5 5Z',
};
export function Icon({
  id,
  size = 24,
  solid = false,
}: {
  id: keyof typeof paths;
  size?: number;
  solid?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{flexShrink: 0}}
    >
      <path d={paths[id]} />
    </svg>
  );
}
