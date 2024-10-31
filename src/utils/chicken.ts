import { breakText } from './utils';

export const getChickenName = (chicken: { name: string }, breakName = false, breakLength?: number) => {
  const chickenName = chicken?.name || 'No Name';
  return breakName ? breakText(chickenName, breakLength) : chickenName;
};

export const chickenFilter = (filter: any, chickens: any[]) => {
  let filteredChickens = chickens
    .map((item) => ({
      ...item,
      podium: item.firsts + item.seconds + item.thirds,
      winnings: item.earnings ? Number(item.earnings) : 0,
    }));
  if (filter?.name) {
    filteredChickens = filteredChickens.filter((item) => item.name.toLowerCase().search((filter?.name || '').toLowerCase()) >= 0);
  }

  if (filter?.po?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.po
        .map((f) => f.value)
        .indexOf(item.peckingOrder) >= 0,
    );
  }

  if (filter?.heritage?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.heritage
        .map((heritage) => heritage.value)
        .indexOf(item.heritage) >= 0,
    );
  }

  if (filter?.talent?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.talent.map((talent) => talent.value).indexOf(item.talent) >= 0,
    );
  }

  if (filter?.stock?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.stock.map((stock) => stock.value).indexOf(item.stock) >= 0,
    );
  }

  if (filter?.gender?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.gender.map((gender) => gender.value).indexOf(item.gender) >= 0,
    );
  }

  if (filter?.color?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.color.map((color) => color.value).indexOf(item.baseBody) >= 0,
    );
  }

  if (filter?.comb?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.comb.map((comb) => comb.value).indexOf(item.combColor) >= 0,
    );
  }

  if (filter?.wattle?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.wattle
        .map((wattle) => wattle.value)
        .indexOf(item.wattleColor) >= 0,
    );
  }

  if (filter?.beak?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.beak.map((beak) => beak.value).indexOf(item.beakColor) >= 0,
    );
  }

  if (filter?.accessory?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.accessory
        .map((accessory) => accessory.value)
        .indexOf(item.beakAccessory) >= 0,
    );
  }

  if (filter?.eye?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.eye.map((eye) => eye.value).indexOf(item.eyesType) >= 0,
    );
  }

  if (filter?.background?.length) {
    filteredChickens = filteredChickens.filter(
      (item) => filter?.background
        .map((background) => background.value)
        .indexOf(item.background) >= 0,
    );
  }

  if (filter?.stripe?.length) {
    filteredChickens = filteredChickens.filter((item) => filter.stripe.map((entry) => entry.value).includes(!!item.stripes));
  }

  if (filter?.listed?.length) {
    filteredChickens = filteredChickens.filter((item) => filter?.listed.map((entry) => entry.value).includes(!!item.lastActiveMarketItemId));
  }

  if (filter?.perfection_min) {
    filteredChickens = filteredChickens.filter(
      (item) => item.perfection >= filter?.perfection_min,
    );
  }

  if (filter?.perfection_max) {
    filteredChickens = filteredChickens.filter(
      (item) => item.perfection <= filter?.perfection_max,
    );
  }

  if (filter?.races_min) {
    filteredChickens = filteredChickens.filter(
      (item) => item.races >= filter?.races_min,
    );
  }

  if (filter?.races_max) {
    filteredChickens = filteredChickens.filter(
      (item) => item.races <= filter?.races_max,
    );
  }

  // if (filter?.placed_min)
  //     filteredChickens = filteredChickens.filter(item => item.poPoints >= filter?.placed_min);

  // if (filter?.placed_max)
  //     filteredChickens = filteredChickens.filter(item => item.poPoints <= filter?.placed_max);

  if (filter?.winnings_min) {
    filteredChickens = filteredChickens.filter(
      (item) => item.firsts >= filter?.winnings_min,
    );
  }

  if (filter?.winnings_max) {
    filteredChickens = filteredChickens.filter(
      (item) => item.firsts <= filter?.winnings_max,
    );
  }

  return filteredChickens;
};
