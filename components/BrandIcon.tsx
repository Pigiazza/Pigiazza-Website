import Image from 'next/image';
import { socials, type Social } from '@/lib/socials';

/** The real app icon of each platform (the same square logo you see on a phone). */
export function BrandIcon({ name, className, size = 40 }: { name: Social['name']; className?: string; size?: number }) {
  const s = socials.find((x) => x.name === name)!;
  return <Image src={s.icon} alt="" width={size} height={size} className={className} />;
}
