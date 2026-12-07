import type { Metadata } from 'next';
import { Moved } from '@/components/moved';
import { asset, basePath } from '@/lib/base-path';

// Kept so links to the old address keep working.
export const metadata: Metadata = {
  title: { absolute: '영상 아카이브 | 사회적연결회복 컨소시엄 사업단' },
  robots: { index: false, follow: true },
  alternates: { canonical: `${basePath}/videos/` },
};

export default function Page() {
  return <Moved to={asset('/videos/#audiobook')} label="영상 아카이브의 오디오북 보기" />;
}
