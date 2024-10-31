import React, {
  useEffect, useMemo, useRef, useState,
} from 'react';
import { Zoom } from '@visx/zoom';
import { RectClipPath } from '@visx/clip-path';
import { hierarchy } from '@visx/hierarchy';
import { useDispatch, useSelector } from 'react-redux';
import { chickenGenealogySelector, chickenSelector } from 'src/store/chicken/selector';
import { getChickenGenealogyRequest } from 'src/store/chicken/reducer';
import { getChickenHierarchy } from './util';
import { Genealogy } from './genealogy';
import './styles.css';

const initialTransform = {
  scaleX: 1,
  scaleY: 1,
  translateX: 0,
  translateY: 0,
  skewX: 0,
  skewY: 0,
};

export type ZoomIProps = {
  width: number;
  height: number;
};

export default function ChickenGenealogy() {
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(600);
  const containerRef = useRef<any>();
  const dispatch = useDispatch();
  const chicken = useSelector(chickenSelector);
  const genealogy = useSelector(chickenGenealogySelector);

  const onChangeWindow = () => {
    setWidth(containerRef.current?.offsetWidth);
    setHeight(containerRef.current?.offsetHeight - 50);
  };

  useEffect(() => {
    window.addEventListener('resize', onChangeWindow);
    onChangeWindow();
    return () => {
      window.removeEventListener('resize', onChangeWindow);
    };
  }, []);

  useEffect(() => {
    if (!chicken) {
      return;
    }

    dispatch(getChickenGenealogyRequest(chicken.id));
  }, [dispatch, chicken]);

  const startX = width / 2;
  const startY = height - 100;

  const hierarchyData = useMemo(() => getChickenHierarchy(chicken, genealogy), [chicken, genealogy]);
  const data = useMemo(() => hierarchy<any>(hierarchyData), [hierarchyData]);

  return (
    <div ref={containerRef} className="bloddline-tab-wrapper">
      <Zoom<SVGSVGElement>
        width={width}
        height={height}
        scaleXMin={1 / 4}
        scaleXMax={5}
        scaleYMin={1 / 4}
        scaleYMax={5}
        initialTransformMatrix={initialTransform}
      >
        {(zoom) => (
          <div className="relative">
            <svg
              width={width}
              height={height}
              style={{ cursor: zoom.isDragging ? 'grabbing' : 'grab', touchAction: 'none' }}
              ref={zoom.containerRef}
            >
              <RectClipPath id="zoom-clip" width={width} height={height} />
              <rect width={width} height={height} rx={20} fill="transparent" />

              <rect
                width={width}
                height={height}
                rx={14}
                fill="transparent"
                onTouchStart={zoom.dragStart}
                onTouchMove={zoom.dragMove}
                onTouchEnd={zoom.dragEnd}
                onMouseDown={zoom.dragStart}
                onMouseMove={zoom.dragMove}
                onMouseUp={zoom.dragEnd}
                onMouseLeave={() => {
                  if (zoom.isDragging) zoom.dragEnd();
                }}
                onDoubleClick={(event) => {
                  zoom.reset();
                  // const point = localPoint(event) || { x: 0, y: 0 };
                  // zoom.scale({ scaleX: 1.2, scaleY: 1.2, point });
                }}
              />
              <g transform={zoom.toString()}>
                <Genealogy data={data} size={80} x={startX} y={startY} />
              </g>
            </svg>
          </div>
        )}
      </Zoom>
    </div>
  );
}
