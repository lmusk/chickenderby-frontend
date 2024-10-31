import React, {
  useCallback, useEffect, useMemo,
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
import { chickenDistanceStatsSelector, chickenSelector } from 'src/store/chicken/selector';
import { groupBy } from 'lodash';
import { chickenStatusColors } from 'src/constant/stats-colors';
import { getChickenDistanceStatsRequest } from 'src/store/chicken/reducer';
import { useChickenStatsFilter } from 'src/contexts/statsFilter';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export function DistancePerformance() {
  const dispatch = useDispatch();
  const { themeColors } = useThemeContext();
  const { filter } = useChickenStatsFilter();
  const distanceStats = useSelector(chickenDistanceStatsSelector);
  const chicken = useSelector(chickenSelector);
  const datasetLabels = useMemo(() => ['Win', 'Podium', 'Show', 'Miss'], []);
  const labels = useMemo(() => [100, 120, 140, 160, 180, 200], []);
  const datasets = useMemo(() => {
    const groupedData = groupBy(distanceStats, 'positionType');
    return datasetLabels.map((label) => ({
      backgroundColor: chickenStatusColors[label],
      label,
      data: labels.map((x) => {
        const item = groupedData[label]?.find((entry) => entry.distance === x);
        return ({
          x,
          y: item?.races || 0,
          total: item?.totalRaces || 0,
        });
      }),
    }));
  }, [datasetLabels, labels, distanceStats]);

  const data = useMemo(() => ({
    labels,
    datasets,
  }), [labels, datasets]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        displayColors: false,
        callbacks: {
          title: (tooltipItem) => `Distance: ${tooltipItem[0].label}m`,
          label: (tooltipItem) => {
            const percent = Number(((tooltipItem.raw.y / tooltipItem.raw.total) * 100).toFixed(2));
            return `${tooltipItem.dataset.label}: ${tooltipItem.raw.y} / ${tooltipItem.raw.total} (${percent}%)`;
          },
        },
      },
      legend: {
        display: true,
        labels: {
          color: themeColors.text,
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        stacked: true,
        title: {
          display: true,
          text: 'Races',
          font: {
            size: 14,
          },
          color: themeColors.text,
        },
        ticks: {
          color: themeColors.text,
          precision: 0,
        },
      },
      x: {
        stacked: true,
        title: {
          display: true,
          font: {
            size: 14,
          },
          text: 'Distances',
          color: themeColors.text,
        },
        ticks: {
          color: themeColors.text,
          callback(value) {
            return `${labels[value]}m`;
          },
        },
        grid: {
          display: false,
        },
      },
    },
  }), [themeColors, labels]);

  const getStats = useCallback(() => {
    if (!chicken) {
      return;
    }

    dispatch(getChickenDistanceStatsRequest({
      chickenId: chicken.id,
      filter,
    }));
  }, [chicken, dispatch, filter]);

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
          Distance Performance
        </div>
      </div>
      <div className="chicken-stats-container flex flex-column items-center">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
