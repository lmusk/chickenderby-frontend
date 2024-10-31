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
import { chickenSelector, chickenTerrainStatsSelector } from 'src/store/chicken/selector';
import { getChickenTerrainStatsRequest } from 'src/store/chicken/reducer';
import { groupBy } from 'lodash';
import { chickenStatusColors } from 'src/constant/stats-colors';
import { useChickenStatsFilter } from 'src/contexts/statsFilter';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export function TerrainPerformance() {
  const { themeColors } = useThemeContext();
  const dispatch = useDispatch();
  const { filter } = useChickenStatsFilter();
  const terrainStats = useSelector(chickenTerrainStatsSelector);
  const chicken = useSelector(chickenSelector);
  const datasetLabels = useMemo(() => ['Win', 'Podium', 'Show', 'Miss'], []);
  const labels = useMemo(() => ['Grass', 'Dirt', 'Rock', 'Road', 'Track', 'Sand', 'Snow'], []);
  const datasets = useMemo(() => {
    const groupedData = groupBy(terrainStats, 'positionType');
    return datasetLabels.map((label) => ({
      backgroundColor: chickenStatusColors[label],
      label,
      data: labels.map((x) => {
        const item = groupedData[label]?.find((entry) => entry.terrainName === x);
        return ({
          x,
          y: item?.races || 0,
          total: item?.totalRaces || 0,
        });
      }),
    }));
  }, [datasetLabels, labels, terrainStats]);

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
          title: (tooltipItem) => `Terrain: ${tooltipItem[0].label}`,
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
          text: 'Terrains',
          color: themeColors.text,
        },
        ticks: {
          color: themeColors.text,
        },
        grid: {
          display: false,
        },
      },
    },
  }), [themeColors]);

  const getStats = useCallback(() => {
    if (!chicken) {
      return;
    }

    dispatch(getChickenTerrainStatsRequest({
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
          Terrain Performance
        </div>
      </div>
      <div className="chicken-stats-container flex flex-column items-center">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}
