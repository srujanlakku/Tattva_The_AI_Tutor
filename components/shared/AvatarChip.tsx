'use client';
import Image from 'next/image';

interface Props {
  name: string;
  avatar?: string;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
}

export default function AvatarChip({ name, avatar, size = 'md', showName = false }: Props) {
  const sizes = { sm: 32, md: 40, lg: 56 };
  const px = sizes[size];
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-2">
      <div
        className="rounded-full overflow-hidden flex items-center justify-center bg-[#EDE9FE] flex-shrink-0 ring-2 ring-[#7C3AED] ring-offset-1"
        style={{ width: px, height: px }}
      >
        {avatar ? (
          <Image
            src={avatar}
            alt={name}
            width={px}
            height={px}
            className="object-cover w-full h-full"
            unoptimized
          />
        ) : (
          <span
            className="font-poppins font-bold text-[#7C3AED]"
            style={{ fontSize: px * 0.35 }}
          >
            {initials}
          </span>
        )}
      </div>
      {showName && (
        <span className="text-sm font-medium text-[#1E293B]">{name}</span>
      )}
    </div>
  );
}
