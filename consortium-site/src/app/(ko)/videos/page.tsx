import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { VideoList } from '@/components/video-list';
import { ko } from '@/content/ko';
import { videos } from '@/data/media';
import { basePath } from '@/lib/base-path';

const title = '영상 아카이브 | 사회적연결회복 컨소시엄 사업단';
const description =
  '사업단이 만든 단편영화와 홍보 영상, 동아시아 고립 서사 오디오북, 답사와 학술활동의 기록을 모아 둔 곳입니다.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${basePath}/videos/` },
  openGraph: { title, description, url: `${basePath}/videos/` },
};

export default function Page() {
  return (
    <>
      <header className="cs-page-hero">
        <div className="cs-shell">
          <p className="cs-label cs-label-light">영상</p>
          <h1>영상 아카이브</h1>
          <p className="cs-page-lead">
            단편영화와 홍보 영상, 동아시아 고립 서사 오디오북, 답사와 학술활동의 기록을 한곳에
            모읍니다.
          </p>
        </div>
      </header>
      <section className="cs-section cs-page-body" aria-label="영상 목록">
        <div className="cs-shell">
          <VideoList items={videos} />
        </div>
      </section>
      <SiteFooter c={ko} />
    </>
  );
}
