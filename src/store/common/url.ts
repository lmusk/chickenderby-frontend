import {
  REACT_APP_API_BASE_URL,
} from 'src/utils/config';

export const URL = {
  API_BASE_URL: REACT_APP_API_BASE_URL,

  getGameResults: '/api/race/game-results',
  userWallet: {
    register: '/api/wallet-register',
    login: '/api/wallet-login',
    logout: '/api/wallet-logout',
    update: '/api/wallet-update',
    get: '/api/user-wallet',
    discordLogin: '/api/discord-login',
    discordLogout: '/api/discord-logout',
  },
  coop: {
    coops: '/api/coops',
    addChickenCoop: '/api/coops/add-chicken',
    removeChickenCoop: '/api/coops/remove-chicken',
  },
  chicken: {
    getChicken: '/api/chicken',
    getAllChickens: '/api/chickens',
    getMyChickens: '/api/chickens',
    updateChickenName: '/api/updateChickenName',
  },
  race: {
    getActiveRaces: '/api/race/all-races-active',
    getScheduledRaces: '/api/race/all-races-scheduled',
    getRaceChickens: 'api/race/get-race-chickens?raceId=',
    getRacesByChicken: 'api/race/get-races-by-chicken',
    getRaceData: 'api/race/get-race-data',
    getTotalRace: 'api/race/total-races',
  },
  getStat: 'api/get-stat',
  settings: {
    isDeploying: 'api/setting/is-deploying',
  },
  jsonPlaceholder: 'https://jsonplaceholder.typicode.com/posts',
  jsonGET: 'https://jsonplaceholder.typicode.com/posts/',
  lane: {
    assignLaneCheck: '/api/assign-lane-check',
    assignLaneForFreeRace: '/api/assign-lane-for-free-race',
    assignLaneForPaidRace: '/api/assign-lane-for-paid-race',
    checkLastRaceAssignment: '/api/get-last-race-assignment',
  },
  tournament: {
    tournament: '/api/tournaments',
    lastTournament: '/api/tournaments/last',
    tournamentRankings: '/api/tournaments/rankings',
  },
  getCoinRate: '/api/getCoinRate',
};
