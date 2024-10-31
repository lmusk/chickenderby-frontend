import React from 'react';
import Countdown from 'react-countdown';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';

import './style.css';
import 'react-circular-progressbar/dist/styles.css';
import { CHICKEN_COLDOWN_TIME } from 'src/utils/config';
import { cooldownColors } from 'src/constant/colors';

export function ColdownTimer({ date }, { date: Date }) {
  const getColdownColor = (percent: number) => {
    const items = cooldownColors.filter((item) => item.percent >= percent);

    return items.length ? items[0].color : cooldownColors[cooldownColors.length - 1].color;
  };
  const renderer = (props) => {
    const {
      days,
      hours,
      minutes,
      seconds,
      completed,
      total,
    } = props;

    if (completed) {
      return <></>;
    }

    let text = '';

    if (days) {
      text = `${days}d, ${hours}h, ${minutes}m`;
    } else if (hours) {
      text = `${hours}h, ${minutes}m`;
    } else if (minutes) {
      text = `${minutes}m, ${seconds}s`;
    } else {
      text = `${seconds}s`;
    }

    const percent = (total / CHICKEN_COLDOWN_TIME) * 100;
    const color = getColdownColor(percent);

    return (
      <div className="coldown-timer">
        <div
          className="coldown-timer-progress"
          style={{
            borderColor: color,
          }}
        >
          <CircularProgressbar
            value={percent}
            strokeWidth={50}
            styles={buildStyles({
              strokeLinecap: 'butt',
              pathColor: color,
              trailColor: 'transparent',
            })}
          />
        </div>
        <p className="coldown-timer-text" style={{ color }}>{text}</p>
      </div>
    );
  };

  return (
    <Countdown
      date={date}
      renderer={renderer}
    />
  );
}
