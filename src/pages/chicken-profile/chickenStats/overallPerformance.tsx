import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';
import { useThemeContext } from 'src/contexts/theme';
import { useDispatch, useSelector } from 'react-redux';
import { chickenOverallStatsSelector, chickenSelector } from 'src/store/chicken/selector';
import { getChickenOverallStatsRequest } from 'src/store/chicken/reducer';
import ordinal from 'ordinal';
import { useChickenStatsFilter } from 'src/contexts/statsFilter';
import { useCurrency } from 'src/contexts/currency';
import { exchangeRateSelector } from 'src/store/exchange/selector';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export function OverallPerformance() {
  const dispatch = useDispatch();
  const chicken = useSelector(chickenSelector);
  const overallStats = useSelector(chickenOverallStatsSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const { filter } = useChickenStatsFilter();
  const { themeColors } = useThemeContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const { currency } = useCurrency();
  const jewelPrice = useMemo(() => coinRate?.jewel || 0, [coinRate]);

  const labels = useMemo(() => {
    if (isExpanded) {
      return ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    }

    return ['Win', 'Podium', 'Show', 'Miss'];
  }, [isExpanded]);

  const object = useMemo(() => labels.map((x) => {
    const stats = overallStats.find((entry) => (isExpanded ? entry.position === Number(x) : entry.positionType === x));
    return {
      x,
      y: stats?.races || 0,
      total: stats?.totalRaces || 0,
    };
  }), [overallStats, isExpanded, labels]);

  const data = useMemo(() => ({
    labels,
    datasets: [
      {
        data: object,
        backgroundColor: '#1283FF',
      },
    ],
  }), [labels, object]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        displayColors: false,
        callbacks: {
          title: () => '',
          label: (tooltipItem) => {
            const percent = Number(((tooltipItem.raw.y / tooltipItem.raw.total) * 100).toFixed(2));
            return `${isExpanded ? ordinal(Number(tooltipItem.label)) : tooltipItem.label}: ${tooltipItem.raw.y} / ${tooltipItem.raw.total} (${percent}%)`;
          },
        },
      },
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: 'Races',
          font: {
            size: 14,
          },
          color: '#1283FF',
        },
        ticks: {
          color: themeColors.text,
          precision: 0,
        },
      },
      x: {
        title: {
          display: true,
          font: {
            size: 14,
          },
          text: 'Finishing Position',
          color: '#1283FF',
        },
        ticks: {
          color: themeColors.text,
          callback(value) {
            return isExpanded ? ordinal(Number(labels[value])) : labels[value];
          },
        },
        grid: {
          display: false,
        },
      },
    },
  }), [themeColors, labels, isExpanded]);

  const getStats = useCallback(() => {
    if (!chicken) {
      return;
    }

    dispatch(getChickenOverallStatsRequest({
      chickenId: chicken.id,
      filter: {
        ...filter,
        feeMin: filter.feeMin ? currency === 'USD' ? Number(filter?.feeMin) / jewelPrice : Number(filter?.feeMin) : undefined,
        feeMax: filter.feeMax ? currency === 'USD' ? Number(filter?.feeMax) / jewelPrice : Number(filter?.feeMax) : undefined,
        isExpand: isExpanded,
      },
    }));
  }, [chicken, dispatch, isExpanded, filter, currency, jewelPrice]);

  useEffect(() => {
    getStats();
  }, [getStats]);

  return (
    <div className="table-responsive chicken-history chicken-stats mt-3">
      <div
        className="chicken-stats-header"
      >
        <div
          className="chicken-stats-title"
        >
          Races vs Finishing Position
        </div>
      </div>
      <div className="chicken-stats-container flex flex-column items-center">
        <Bar options={options} data={data} />
      </div>
      <div className="flex items-center justify-center">
        <div className="custom-checkbox left mb-3 mt-3">
          <label>
            <input
              type="checkbox"
              checked={isExpanded}
              onChange={() => setIsExpanded(!isExpanded)}
            />
            Expand
          </label>
        </div>
      </div>
    </div>
  );
}
