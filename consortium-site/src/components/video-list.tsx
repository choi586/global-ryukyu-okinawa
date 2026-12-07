'use client';
import { useEffect, useState } from 'react';
import { asset } from '@/lib/base-path';
import { videoKinds, type Video, type VideoKind } from '@/data/media';
import { FilmPlayer } from './film-player';
import { YoutubePlayer } from './youtube-player';

type Filter = '전체' | VideoKind;

const fromHash = (): Filter =>
  videoKinds.find((kind) => kind.slug === window.location.hash.slice(1))?.name ?? '전체';

export function VideoList({ items }: { items: Video[] }) {
  const [filter, setFilter] = useState<Filter>('전체');
  // A link such as /videos/#audiobook opens that group directly.
  useEffect(() => {
    const sync = () => setFilter(fromHash());
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const choose = (next: Filter) => {
    setFilter(next);
    const slug = videoKinds.find((kind) => kind.name === next)?.slug;
    window.history.replaceState(null, '', slug ? `#${slug}` : window.location.pathname);
  };
  const shown = filter === '전체' ? items : items.filter((item) => item.kind === filter);
  const count = (kind: Filter) =>
    kind === '전체' ? items.length : items.filter((item) => item.kind === kind).length;

  return (
    <>
      <div className="cs-tabs" role="group" aria-label="영상 구분">
        {(['전체', ...videoKinds.map((kind) => kind.name)] as Filter[]).map((kind) => (
          <button
            key={kind}
            type="button"
            className={'cs-tab' + (filter === kind ? ' is-active' : '')}
            aria-pressed={filter === kind}
            onClick={() => choose(kind)}
          >
            {kind}
            <span>{count(kind)}</span>
          </button>
        ))}
      </div>
      {shown.length ? (
        <ul className="cs-video-grid">
          {shown.map((item) => (
            <li key={item.kind + item.title} className="cs-video">
              {item.youtube ? (
                <YoutubePlayer
                  url={item.youtube}
                  title={item.title}
                  thumb={item.thumb}
                  thumbFocus={item.thumbFocus}
                />
              ) : item.file ? (
                <FilmPlayer
                  src={asset(`/images/consortium/${item.file}`)}
                  poster={item.poster ? asset(`/images/consortium/${item.poster}`) : ''}
                  label={item.title}
                  playLabel={`${item.title} 재생`}
                />
              ) : null}
              <p className="cs-card-type">{[item.kind, item.note].filter(Boolean).join(' · ')}</p>
              <h2>{item.title}</h2>
              {item.summary ? <p>{item.summary}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="cs-empty">
          {filter === '전체' ? '영상을 준비하고 있습니다.' : `${filter}을 준비하고 있습니다.`}
          <span>공개되는 대로 이곳에 차례로 올립니다.</span>
        </p>
      )}
    </>
  );
}
