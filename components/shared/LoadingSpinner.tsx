'use client';

interface Props {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export default function LoadingSpinner({ size = 'md', color = '#7C3AED' }: Props) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10' };
  return (
    <div
      className={`${sizes[size]} rounded-full border-4 animate-spin`}
      style={{ borderColor: `${color}40`, borderTopColor: 'transparent' }}
    />
  );
}
