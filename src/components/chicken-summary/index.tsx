import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import './styles.css';
import { cloneDeep } from 'lodash';

export function ChickenSummary({
  chicken, width, columnWidth = 190, defaultColumn = 7,
}: { chicken: any, width: number; columnWidth?: number, defaultColumn?: number }) {
  const [column, setColumn] = useState(defaultColumn);

  const mainData = useMemo(() => [
    {
      title: 'Key Traits',
      value: [
        {
          title: 'Heritage',
          info: chicken?.heritage,
        },
        {
          title: 'Perfection',
          info: `${chicken.perfection}%`,
        },
        {
          title: 'Stock',
          info: chicken?.stock,
        },
        {
          title: 'Talent',
          info: chicken?.talent,
        },
        {
          title: 'Terrain Preference',
          info: chicken?.terrainPreference || '-',
        },
        {
          title: 'Distance Preference',
          info: chicken?.distancePreference || '-',
        },
        {
          title: 'Talent Preference',
          info: chicken?.talentPreference || '-',
        },
      ],
    },
    {
      title: 'Racing Stats',
      value: [
        {
          title: 'PO',
          info: chicken?.peckingOrder,
        },
        {
          title: 'Situation',
          info: chicken?.situation,
        },
        {
          title: 'Races',
          info: chicken?.races,
        },
        {
          title: 'Winning',
          info: chicken.earnings,
        },
        {
          title: 'Win %',
          info: `${chicken?.firstPlacedPercentage} %`,
        },
        {
          title: 'Podiums',
          info: chicken.placed,
        },
        {
          title: 'Podiums %',
          info: `${((chicken.placed / chicken.races) * 100).toFixed(2)}%`,
        },
        {
          title: 'History',
          info: `${chicken.firsts}/${chicken.seconds}/${chicken.thirds}`,
        },
      ],
    },
    {
      title: 'Appearance',
      value: [
        {
          title: 'Gender',
          info: chicken?.gender,
        },
        {
          title: 'Color',
          info: chicken.baseBody,
        },
        {
          title: 'Eyes',
          info: chicken?.eyesType,
        },
        {
          title: 'Beak',
          info: chicken?.beakColor,
        },
        {
          title: 'Comb',
          info: chicken?.combColor,
        },
        {
          title: 'Wattle',
          info: chicken?.wattleColor,
        },
        {
          title: 'Legs',
          info: chicken?.legs,
        },
        {
          title: 'Stripes',
          info: chicken.stripes ? 'Yes' : 'No',
        },
        {
          title: 'Beak Accessory',
          info: chicken.beakAccessory || '-',
        },
      ],
    },
    {
      title: 'Fusion',
      value: [
        {
          title: 'Fusion',
          info: ['Fusion Result', 'Was Fused'].includes(chicken?.status) ? chicken.status : '-',
        },
        {
          title: 'Generation',
          info: chicken?.generation,
        },
        {
          title: 'Material Chicken A',
          info: chicken?.materialChickenId1 || '-',
        },
        {
          title: 'Material Chicken B',
          info: chicken?.materialChickenId2 || '-',
        },
      ],
    },
  ], [chicken]);

  const onResize = useCallback(() => {
    setColumn(Math.min(Math.floor(width / columnWidth), defaultColumn));
  }, [defaultColumn, columnWidth, width]);

  useEffect(() => {
    onResize();
  }, [onResize]);

  function SummaryItem({ title, value, index }: { title: string, value?: string, index: number }) {
    const className = (column % 2 === 0) ? (Math.floor(index / column) % 2 === 1 ? (index % 2 === 1 ? 'even' : 'odd') : (index % 2 === 1 ? 'odd' : 'even')) : (index % 2 === 1 ? 'odd' : 'even');

    return (
      <div className={`summary-box-item ${className}`}>
        <div className="summary-box-item-title">{title}</div>
        <div className="summary-box-item-value">{value}</div>
      </div>
    );
  }

  function SummaryBoxes() {
    return (
      <>
        {mainData.map((data, index) => {
          const values = cloneDeep(data?.value);
          const rest = data.value.length % column;
          const restLength = rest ? column - rest : 0;
          Array.from({ length: restLength }, (_, inx) => inx).forEach(() => {
            values.push({
              title: '',
              info: '',
            });
          });
          return (
            <div
              className="summary-box"
              key={data.title || `unknown-${index}`}
            >
              <div className="summary-box-title">{data.title}</div>
              <div
                className="summary-box-body"
                style={{
                  gridTemplateColumns: `repeat(${column}, 1fr)`,
                }}
              >
                {values.map((val, idx) => (
                  <SummaryItem title={val.title} value={val.info} key={val.title || `summary-empty-${idx}`} index={idx} />
                ))}
              </div>
            </div>
          );
        })}
      </>
    );
  }

  return (
    <div className="summary-wrapper">
      <SummaryBoxes />
    </div>
  );
}
