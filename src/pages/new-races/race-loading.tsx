import React, { useMemo } from 'react';
import ContentLoader from 'react-content-loader';

export function RaceLoading({ count = 10 }: { count?: number }) {
  const numbers = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < count; i += 1) {
      data.push(i + 1);
    }
    return data;
  }, [count]);

  return (
    <>
      {numbers.map((number) => (
        <div key={number} className="race race-empty">
          <ContentLoader viewBox="0 0 1422 156" gradientRatio={1.2} backgroundColor="#162431">
            <rect x="38" y="29.5" rx="3" ry="3" width="200" height="20" />
            <rect x="38" y="60" rx="3" ry="3" width="150" height="15" />
            <rect x="38" y="90" rx="3" ry="3" width="300" height="20" />
            <rect x="38" y="125" rx="3" ry="3" width="250" height="18" />
            <rect x="1234" y="29.5" rx="3" ry="3" width="150" height="20" />
            <rect x="1284" y="68" rx="3" ry="3" width="100" height="20" />
            <rect x="1184" y="106.5" rx="3" ry="3" width="200" height="20" />
          </ContentLoader>
        </div>
      ))}
    </>
  );
}
