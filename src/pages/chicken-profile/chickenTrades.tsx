import React, { useEffect } from 'react';
import { useChickenContext } from 'src/contexts/chicken';
import { TradeActivities } from './tradeActivities';
import { TradeOffers } from './tradeOffers';

export function ChickenTrades() {
  const { onRenderOriginalImage } = useChickenContext();
  useEffect(() => {
    onRenderOriginalImage(true);

    return () => {
      onRenderOriginalImage(false);
    };
  }, [onRenderOriginalImage]);
  return (
    <>
      <TradeOffers />
      <TradeActivities />
    </>
  );
}
