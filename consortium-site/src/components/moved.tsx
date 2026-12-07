'use client';
import { useEffect } from 'react';

// Old address: send the visitor on to where the page now lives. The link
// below it still works if scripts are off.
export function Moved({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return (
    <section className="cs-section cs-page-body">
      <div className="cs-shell">
        <p className="cs-empty">
          이 페이지는 영상 아카이브로 옮겼습니다.
          <span>
            <a href={to}>{label} →</a>
          </span>
        </p>
      </div>
    </section>
  );
}
