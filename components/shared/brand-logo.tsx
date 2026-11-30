import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export function BrandLogo({
  className,
  priority = false,
  full = false,
}: {
  className?: string;
  priority?: boolean;
  full?: boolean;
}) {
  return (
    <span className={cn('relative block w-36 overflow-hidden rounded-lg bg-ink-950', full ? 'aspect-[3/2]' : 'aspect-[2.25/1]', className)}>
      <Image
        src="/immospain-logo.png"
        alt="ImmoSpain"
        width={1536}
        height={1024}
        sizes="(min-width: 640px) 240px, 224px"
        priority={priority}
        className={full ? 'h-auto w-full' : 'absolute left-1/2 top-1/2 h-auto w-[122%] max-w-none -translate-x-1/2 -translate-y-[37%]'}
      />
    </span>
  );
}
