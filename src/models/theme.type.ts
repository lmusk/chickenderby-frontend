export interface ThemeColorScheme {
  table: string;
  tableStriped: string;
  tableRowOdd: string;
  tableRowEven: string;
  tableBorder: string;
  subTable: string;
  subTableHeader: string;
  box: string;
  boxLine: string;
  text: string;
  textLight: string;
  textBlue: string;
  textBlueLight: string;
  navBg: string;
  navSubBg: string;
  navText: string;
  background: string;
  modal: string;
  modalTitle: string;
  label: string;
  input: string;
  loading: string;
  select: string;
  placeholder: string;
  hoverBlue: string;
  hoverDanger: string;
  hoverYellow: string;
  hoverGreen: string;
  homeBg: string;
  classBg: string;
  tournament: string;
  tag: string;
  marketplaceBg: string;
  fusedChickenBg: string;
  materialChickenBg: string;
  boxShadow: string;
  genealogyLine: string;
  // coin mint
  coinMintBorder: string;
  coinMintTopBg: string;
  coinMintProgressBorder: string;
  coinMintProgressBottomColor: string;
  coinMintSwitchActive: string;
  coinMintBottomBg: string;
  lineGradient1: string;
  lineGradient2: string;

  trackOwnershipBg: string;
  raceTrackImgGradient: string;
  tableBtn: string;
  trackOwnershipTableFooterBorderColor: string;
  trackOwnershipIconBg: string;
  trackOwnershipMobileHeader: string;
  raceTrackTableRowEvenBg: string;
  raceTrackTableRowOddBg: string;
  // presale-dashboard
  presaleDashboardCopyIcon: string;
  // race-details
  raceDetailsText: string;
  chickenProfileBargraphBg: string;
  chickenCardCompBorder: string;
  checkoutModalBg: string;
  completeCheckoutBorder: string;
  // jewel-page
  jewelInputBg: string;
  jewelDividerBg: string;
  jewelBg: string;

  // chicken-staking

  chickenStakingBgSecondary: string;
  chickenStakingTitle: string;
  chickenStakingSwitchActive: string;
  chickenStakingDivider: string;
  dailyPassTextColor: string;
  packingOrderTextColor: string;
  packingButtonBg: string;
  dailyPassBg: string;
  racesTabBg: string;
  bgPrimary: string;
  raceBg: string;
  raceBgHover: string;
  raceBgDark: string;
  primary: string;
  raceText: string;
  raceTextGray: string;
  raceTextLight: string;
  raceLine: string;
  miniScroll: string;
  waitlistCardBg: string;
  waitlistCardBoxShadow: string;
  communitySaleCardShadow: string;
}

export type ThemeType = 'dark' | 'light';

export type Theme = {
  [theme: string]: ThemeColorScheme;
};
