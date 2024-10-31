import React, { useMemo } from 'react';

import './styles.css';
import moment from 'moment-timezone';
import { bawkPreSaleDatesSelector } from 'src/store/bawk-presale/selector';
import { useSelector } from 'react-redux';
import Countdown from 'react-countdown';
import { AddToCalendar } from '../add-to-calendar';

export function BawkAnnouncement({ isFixed }: { isFixed?: boolean }) {
  const preSaleDates = useSelector(bawkPreSaleDatesSelector);

  const now = useMemo(() => moment.utc(), []);
  const presaleStartsAt = useMemo(() => preSaleDates.presaleStartsAt, [preSaleDates]);
  const presaleEndsAt = useMemo(() => preSaleDates.presaleEndsAt, [preSaleDates]);
  const isAllowedPresale = useMemo(() => !!preSaleDates.presaleStartsAt, [preSaleDates]);
  const isBeforePresale = useMemo(() => preSaleDates.presaleStartsAt && now.isBefore(moment(preSaleDates.presaleStartsAt)), [preSaleDates, now]);
  const presaleDateTime = useMemo(() => (isBeforePresale ? preSaleDates.presaleStartsAt : preSaleDates.presaleEndsAt), [isBeforePresale, preSaleDates]);

  const presaleTimer = ({
    days, hours, minutes, seconds, completed,
  }, prefix) => {
    if (completed) {
      return <>$BAWK PRESALE COMPLETED</>;
    }

    let text = `${prefix} - `;

    if (days) {
      text += `${days}d, ${hours}h, ${minutes}m`;
    } else if (hours) {
      text += `${hours}h, ${minutes}m`;
    } else if (minutes) {
      text += `${minutes}m, ${seconds}s`;
    } else {
      text += `${seconds}s`;
    }

    // Render a countdown
    return (
      <>
        {text}
      </>
    );
  };

  const location = useMemo(() => `${window.location.origin}/community-sale`, []);

  return (
    <div className={`bawk-sales-announce ${isFixed ? 'fixed' : ''}`}>
      {isAllowedPresale ? <Countdown date={presaleDateTime} renderer={(props) => presaleTimer(props, isBeforePresale ? '$BAWK PRESALE STARTS IN' : '$BAWK PRESALE ENDS IN')} /> : '$BAWK PRESALE END OF MARCH'}
      {isBeforePresale && (
        <AddToCalendar
          title="$BAWK Community Fire Sale 🔥"
          description={`$BAWK Community Fire Sale 🔥\n${location}`}
          startTime={presaleStartsAt?.toISOString()}
          endTime={presaleEndsAt?.toISOString()}
          location={location}
          tooltip="Add to calendar"
        />
      )}
    </div>
  );
}
