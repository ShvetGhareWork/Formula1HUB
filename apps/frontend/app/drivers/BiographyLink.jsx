'use client';

export default function BiographyLink({ url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-f1-red hover:underline text-xs relative z-30"
      onClick={(e) => e.stopPropagation()}
    >
      Biography →
    </a>
  );
}
