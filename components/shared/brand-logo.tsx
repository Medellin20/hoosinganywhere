import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('inline-flex w-36 items-center gap-2 whitespace-nowrap text-xl font-extrabold tracking-tight text-canal-800', className)}>
      <Image src="/icon.png" alt="" width={32} height={32} priority={priority} />
      ImmoSpain
    </span>
  );
}
