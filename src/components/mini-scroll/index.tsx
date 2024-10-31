import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';

import './styles.css';
import { useThemeContext } from 'src/contexts/theme';
import { ArrowIcon } from '../arrow-icon';

export function MiniScroll({ scrollRef, arrowColor }: {
  scrollRef: React.MutableRefObject<HTMLInputElement>;
  arrowColor?: string;
}) {
  const { themeColors } = useThemeContext();
  const [contentWidth, setContentWidth] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [hasScroll, setHasScroll] = useState(true);
  const ref = useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
  let preventEvent = false;
  const observable = useCallback(() => scrollRef.current, [scrollRef]);
  const [oldValue, setOldValue] = useState(observable());

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const observer = new MutationObserver(() => {
    const newValue = observable();
    if (oldValue !== newValue) {
      onResize();
      setOldValue(newValue);
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      observer.observe(scrollRef.current, { childList: true, subtree: true });
    }
  }, [observer, scrollRef]);

  const onResize = useCallback(() => {
    setContentWidth((scrollRef.current.scrollWidth / scrollRef.current.clientWidth) * 100);
    setRatio(ref.current.clientWidth / scrollRef.current.clientWidth);
    setHasScroll(scrollRef.current.scrollWidth > scrollRef.current.clientWidth);
  }, [scrollRef, ref]);

  const onScrollRoot = useCallback((e) => {
    if (preventEvent) {
      preventEvent = false;
      return;
    }

    if (ref.current && ratio) {
      preventEvent = true;
      ref.current.scrollLeft = e.currentTarget.scrollLeft * ratio;
    }
  }, [scrollRef, ratio]);

  const onScrollThumb = useCallback((e) => {
    if (preventEvent) {
      preventEvent = false;
      return;
    }

    if (scrollRef.current && ratio) {
      preventEvent = true;
      scrollRef.current.scrollLeft = e.currentTarget.scrollLeft / ratio;
    }
  }, [ref, ratio]);

  useEffect(() => {
    onResize();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [onResize]);

  useEffect(() => {
    scrollRef?.current?.addEventListener('scroll', onScrollRoot);

    return () => {
      scrollRef?.current?.removeEventListener('scroll', onScrollRoot);
    };
  }, [onScrollRoot, scrollRef]);
  useEffect(() => {
    ref?.current?.addEventListener('scroll', onScrollThumb);

    return () => {
      ref?.current?.removeEventListener('scroll', onScrollThumb);
    };
  }, [onScrollThumb, ref]);

  return (
    <div className={`mini-scroll-container ${hasScroll ? 'show' : ''}`}>
      <ArrowIcon color="white" />
      <div>scroll this</div>
      <div className="scroll-thumb" ref={ref}>
        <div style={{ width: `${contentWidth}%`, height: 1 }} />
      </div>
    </div>
  );
}
