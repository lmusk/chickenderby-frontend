/* eslint-disable react/jsx-props-no-spreading */
import React, {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import Slider from 'react-slick';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { totalRaceSelector } from 'src/store/races/selector';
import {
  isLoggedInSelector, roadMapsSelector, userWalletIdSelector, userWalletSelector,
} from 'src/store/userWallet/selector';
import { coinPresaleContractService } from 'src/services/contracts';
import { getTotalRaceAction } from 'src/store/races/action';
import { getRoadMapsRequest } from 'src/store/userWallet/reducer';
import { Default, ExpansionPanel, Mobile } from 'src/components';

import chickensImage from 'src/assets/images/home/chickens.webp';
import bawkToken from 'src/assets/images/home/bawk_token.webp';
import bawk from 'src/assets/images/home/bawk.webp';
import polygon from 'src/assets/images/home/polygon.webp';
import saleImg from 'src/assets/images/home/sale.webp';
import number1 from 'src/assets/images/home/number_1.png';
import number2 from 'src/assets/images/home/number_2.png';
import number3 from 'src/assets/images/home/number_3.png';
import cartIcon from 'src/assets/images/home/cart.png';
import winIcon from 'src/assets/images/home/win.png';
import lockIcon from 'src/assets/images/home/lock.png';
import card4Icon from 'src/assets/images/home/card4.webp';
import card5Icon from 'src/assets/images/home/card5.webp';
import card6Icon from 'src/assets/images/home/card6.webp';
import bawkIcon from 'src/assets/images/home/bawk-icon.png';
import chickenWorldImg from 'src/assets/images/home/chicken_world.webp';
import screen1 from 'src/assets/images/home/screens/screen1.webp';
import screen2 from 'src/assets/images/home/screens/screen2.webp';
import screen3 from 'src/assets/images/home/screens/screen3.webp';
import screen4 from 'src/assets/images/home/screens/screen4.webp';
import screen5 from 'src/assets/images/home/screens/screen5.webp';
import screen6 from 'src/assets/images/home/screens/screen6.webp';
import arrowLeft from 'src/assets/images/home/arrow-left.svg';
import arrowRight from 'src/assets/images/home/arrow-right.svg';
import telegramIcon from 'src/assets/images/home/icons/telegram.png';
import twitterIcon from 'src/assets/images/home/icons/twitter.png';
import discordIcon from 'src/assets/images/home/icons/discord.png';

import { CoinMint } from '../../coinMint';
import { Header } from '../header';

const settings: any = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  rows: 2,
  slidesToScroll: 1,
  prevArrow: <PrevArrow />,
  nextArrow: <NextArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        rows: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        rows: 1,
      },
    },
  ],
};

const faq = [
  {
    title: 'When is the claim and launch of $BAWK?',
    content: 'The claim of $BAWK will occur shortly after the conclusion of the presale. The exact date, time and location of the claim will be announced here on our website, through our discord, and other social media platforms.',
  },
  {
    title: 'How do I claim my $BAWK?',
    content: 'Claiming will be live on the chickenderby.com using the same wallet you used to contribute.',
  },
  {
    title: 'Where can I contact support?',
    content: 'Support Tickets can be raised through our discord. You can join the Chicken Derby community discord at discord.gg/chicken-derby.',
  },
];

export default function Home({ onOpenNotification }: {
  onOpenNotification?: () => void
}) {
  const dispatch = useDispatch();
  const storyRef = useRef<any>();
  const [userDeposits, setUserDeposits] = useState(0);

  const coinRate = useSelector(exchangeRateSelector);
  const totalRace = useSelector(totalRaceSelector);
  const roadMaps = useSelector(roadMapsSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWalletId = useSelector(userWalletIdSelector);
  const userWallet = useSelector(userWalletSelector);

  const observer = useMemo(() => new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && onOpenNotification) {
        onOpenNotification();
      }
    },
  ), [storyRef]);

  useEffect(() => {
    observer.observe(storyRef.current);
    return () => observer.disconnect();
  }, []);

  const getUserDeposits = useCallback(async () => {
    if (!isLoggedIn || !userWalletId) {
      setUserDeposits(0);
      return;
    }

    try {
      const deposits = await coinPresaleContractService.getUserDeposits(userWalletId);
      setUserDeposits(deposits);
    } catch (err) {
      //
    }
  }, [isLoggedIn, userWalletId]);

  useEffect(() => {
    getUserDeposits();
  }, [getUserDeposits]);

  useEffect(() => {
    dispatch(getTotalRaceAction());
    dispatch(getRoadMapsRequest());
  }, [dispatch]);

  return (
    <div className="home">
      <div className="home-top">
        <Header />
        <div className="container">
          <div id="presale" className="home-top-container">
            <div>
              <h1>Chicken Derby</h1>
              <p>
                Let’s get racing! Join the presale.
              </p>
              <a className="btn-whitepaper" href="https://bitlovin.gitbook.io/chicken-derby-whitepaper" target="__blank">Whitepaper</a>
            </div>
            <CoinMint />
          </div>
        </div>
      </div>
      <div className="home-universe main-container">
        <div className="container">
          <h1 className="text-center">
            CHICKEN DERBY UNIVERSE
            <span>
              IN NUMBERS
            </span>
          </h1>
          <img className="chickens-img" src={chickensImage} alt="" />
          <div className="universe-stats">
            <div className="universe-item">
              <div className="universe-value">2021</div>
              <div className="universe-label">Year of launch</div>
            </div>
            <div className="universe-item">
              <div className="universe-value">$1,500,000+</div>
              <div className="universe-label">in player payouts</div>
            </div>
            <div className="universe-item">
              <div className="universe-value">$10,000,000+</div>
              <div className="universe-label">in secondaries</div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-popular main-container">
        <div className="container">
          <h1>
            Popular around
            <br />
            the globe
          </h1>
          <div className="home-popular-rates">
            <div className="home-popular-rate" style={{ width: '25%' }}>
              <div className="flex justify-between">
                <div className="home-popular-label">Europe</div>
                <div className="home-popular-percent">25%</div>
              </div>
              <div className="home-popular-rate-bar" />
            </div>
            <div className="home-popular-rate" style={{ width: '35%' }}>
              <div className="flex justify-between">
                <div className="home-popular-label">USA</div>
                <div className="home-popular-percent">35%</div>
              </div>
              <div className="home-popular-rate-bar" />
            </div>
            <div className="home-popular-rate" style={{ width: '24%' }}>
              <div className="flex justify-between">
                <div className="home-popular-label">Asia</div>
                <div className="home-popular-percent">24%</div>
              </div>
              <div className="home-popular-rate-bar" />
            </div>
            <div className="home-popular-rate" style={{ width: '16%' }}>
              <div className="flex justify-between">
                <div className="home-popular-label">Other</div>
                <div className="home-popular-percent">16%</div>
              </div>
              <div className="home-popular-rate-bar" />
            </div>
          </div>
        </div>
      </div>
      <div className="token-info main-container">
        <div className="container">
          <h1>BAWK Token info</h1>
          <div className="token-info-cards">
            <div><img src={bawkToken} alt="bawk token" /></div>
            <div><img src={bawk} alt="bawk token" /></div>
            <div><img src={polygon} alt="bawk token" /></div>
          </div>
          {/* <div className="token-contract">
            <CopyToClipboard
              onCopy={() => toast.success('Copied link')}
              text={`https://polygonscan.com/address/${BAWK_CONTRACT_ADDRESS}`}
            >
              <div className="copy-icon" onClick={(e) => e.stopPropagation()}>
                <CopyIcon size={50} color="#52F474" />
              </div>
            </CopyToClipboard>
            <div className="token-contract-address">
              {BAWK_CONTRACT_ADDRESS.substring(0, 10)}
            </div>
            <a href={`https://polygonscan.com/address/${BAWK_CONTRACT_ADDRESS}`} target="__blank">
              <ExternalLinkIcon size={40} color="#52F474" />
            </a>
          </div>
          <div className="token-contract-label">Token contract Address</div> */}
        </div>
      </div>
      <div className="earn-presale main-container">
        <div className="container">
          <h1>Earn yield during the presale</h1>
          <img src={saleImg} alt="" />
          <p>Don’t wait for the presale to end. Start today by earning yield on your BAWK tokens through purchasing them during the presale.</p>
        </div>
      </div>
      <div className="staking-works main-container">
        <div className="container">
          <h1>How staking works</h1>
          <div className="staking-works-cards">
            <div className="staking-works-card">
              <div className="card-icons">
                <img className="number" src={number1} alt="1" />
                <img className="icon" src={cartIcon} alt="cart" />
              </div>
              <p>Buy BAWK tokens during the presale.</p>
            </div>
            <div className="staking-works-card">
              <div className="card-icons">
                <img className="number" src={number2} alt="1" />
                <img className="icon" src={lockIcon} alt="cart" />
              </div>
              <p>Stake your tokens in Chicken Racing Companies.</p>
            </div>
            <div className="staking-works-card">
              <div className="card-icons">
                <img className="number" src={number3} alt="1" />
                <img className="icon" src={winIcon} alt="cart" />
              </div>
              <p>Enter chicken races and place your wagers on your champion.</p>
            </div>
          </div>
          <div className="bawk-utils">
            <h1>BAWK utility</h1>
            <div className="bawk-utils-container">
              <div className="bawk-utils-items">
                <div className="bawk-utils-item">
                  <img src={bawkIcon} alt="" />
                  <p>BAWK emerged from a mix of meme culture, chicken racing, and opportunities for players to earn ETH.</p>
                </div>
                <div className="bawk-utils-item">
                  <img src={bawkIcon} alt="" />
                  <p>Chicken Derby is ready to shake up the industry with its thrilling races, thriving ecosystem, fun utility, and potent meme appeal.</p>
                </div>
              </div>
              <img src={card4Icon} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="main-container" id="tokenomics">
        <div className="container">
          <h1>Tokenomics</h1>
          <div className="universe-stats">
            <div className="universe-item">
              <div className="universe-value">30%</div>
              <div className="universe-label">Pre-sale</div>
            </div>
            <div className="universe-item">
              <div className="universe-value">22%</div>
              <div className="universe-label">Ecosystem</div>
            </div>
            <div className="universe-item">
              <div className="universe-value">8%</div>
              <div className="universe-label">Liquidity Pool</div>
            </div>
            <div className="universe-item">
              <div className="universe-value">40%</div>
              <div className="universe-label">Staking Rewards</div>
            </div>
          </div>
        </div>
      </div>
      <div className="main-container">
        <div className="container">
          <div className="our-studio">
            <img src={card6Icon} alt="" />
            <div>
              <h1>Our studio</h1>
              <p>Chicken Derby is developed by an international team that aims to introduce the joy of core gaming experiences to casual players. We leverage decentralized technology to capture and redistribute the value added towards our active player base.</p>
            </div>
            <img src={card5Icon} alt="" />
          </div>
        </div>
      </div>
      <div className="main-container">
        <div className="container">
          <div className="our-story" id="about">
            <h1 ref={storyRef}>Our story</h1>
            <div className="our-story-container">
              <ul>
                <li>Team decided it was unfair that player’s didn’t receive any upside from its gaming participation, and decided to do something about it. </li>
                <li>Saw the potential in decentralised technology and its ERC-721 contracts.</li>
                <li>Launched the genesis collection for Chicken Derby, and sold out in less then 15 minutes. And generated over 10,000,000 USD in secondary sales. </li>
                <li>Released its public beta, and generated over 1,500,000 USD in volume.</li>
                <li>Expanded its universe with more features such as the fusion mechanic. </li>
                <li>Decided to capture the fees generated from the game and efficiently utilize decentralized technology to give back to our active base of gamers.</li>
              </ul>
              <img src={chickenWorldImg} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="new-game main-container">
        <div className="container">
          <h1>
            NEW GAMING
            <span>EXPERIENCES</span>
          </h1>
          <p>Our R&D team is constantly working on new products within the franchise to enrich the player experience and expand the fan base.</p>
        </div>
      </div>
      <div className="core-values-container main-container">
        <div className="container">
          <h1>Our core values</h1>
          <div className="core-values">
            <div className="core-value">
              <h5>Follow our own path</h5>
              <p>We believe that everyone can contribute to the world in their own way. That’s why we embrace following our own path of enriching the new paradigm in gaming and provide opportunities to everyone who shares our goals and values. </p>
            </div>
            <div className="core-value">
              <h5>Competence over rank</h5>
              <p>We let the results speak for themselves, and we cherish the competence of our team regardless of the rank. This way we benefit as a company from our performance based approach. </p>
            </div>
            <div className="core-value">
              <h5>Evolving in a fast paced world</h5>
              <p>We are always focused on the what’s next and pursuing the latest development of value add towards our community an fan base.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="game-background-container main-container">
        <div className="container">
          <p>Gaming is the largest entertainment segment and embraced by people of various backgrounds and Web3 is unlocking it’s next wave of potential.</p>
        </div>
      </div>
      <div className="main-container">
        <div className="container">
          <div className="screenshots">
            <h1>Chicken Derby - Screenshots</h1>
            <Slider {...settings}>
              <div>
                <img src={screen1} alt="" />
              </div>
              <div>
                <img src={screen2} alt="" />
              </div>
              <div>
                <img src={screen3} alt="" />
              </div>
              <div>
                <img src={screen4} alt="" />
              </div>
              <div>
                <img src={screen5} alt="" />
              </div>
              <div>
                <img src={screen6} alt="" />
              </div>
            </Slider>
          </div>
        </div>
      </div>
      <div className="how-to-buy-container main-container">
        <div className="container">
          <div className="how-to-buy" id="how-to-buy">
            <h1>HOW TO BUY</h1>
            <div className="buy-steps">
              <Default>
                <div className="steppers">
                  <div className="step left">
                    <p>
                      Make sure you have a MetaMask wallet installed on your browser or use the wallet Trust Wallet. You will be able to purchase from your desktop or mobile device.
                    </p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>01</h5>
                    </div>
                  </div>
                  <div className="step left">
                    <p>
                      Once the presale has concluded, you will
                      be able to claim your BAWK tokens.
                      We will release details closer to the time.
                    </p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>03</h5>
                    </div>
                  </div>
                </div>
                <div className="steppers-line" />
                <div className="steppers">
                  <div className="step right">
                    <p>Once you have your wallet installed, click “Connect Wallet” and select the chosen wallet. Then you have 2 options, buy with ETH, or buy with USDT. Type in the amount of BAWK you wish to purchase, and then click Buy Tokens.</p>
                    <p>Your wallet provider will ask you to confirm the transaction and will also show you the cost of gas. When purchasing with USDT you will be asked to approve the purchase TWICE. The first approval is for the USDT contract and the second is for the transaction.</p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>02</h5>
                    </div>
                  </div>
                </div>
              </Default>
              <Mobile>
                <div className="steppers">
                  <div className="step left">
                    <p>
                      Make sure you have a MetaMask wallet installed on your browser or use the wallet Trust Wallet. You will be able to purchase from your desktop or mobile device.
                    </p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>01</h5>
                    </div>
                  </div>
                  <div className="step right">
                    <p>Once you have your wallet installed, click “Connect Wallet” and select the chosen wallet. Then you have 2 options, buy with ETH, or buy with USDT. Type in the amount of BAWK you wish to purchase, and then click Buy Tokens.</p>
                    <p>Your wallet provider will ask you to confirm the transaction and will also show you the cost of gas. When purchasing with USDT you will be asked to approve the purchase TWICE. The first approval is for the USDT contract and the second is for the transaction.</p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>02</h5>
                    </div>
                  </div>
                  <div className="step left">
                    <p>
                      Once the presale has concluded, you will
                      be able to claim your BAWK tokens.
                      We will release details closer to the time.
                    </p>
                    <div className="step-number">
                      <p>step</p>
                      <h5>03</h5>
                    </div>
                  </div>
                </div>

              </Mobile>
            </div>
          </div>
          <div className="join-presale">
            <h1>
              YOUR NEXT
              <span>
                ADVENTURE IS HERE
              </span>
            </h1>
            <p>Ready for more?</p>
            <a className="join-btn" href="#presale">JOIN THE PRESALE</a>
          </div>
        </div>
      </div>
      <div className="home-footer-container" id="faq">
        <div className="container">
          <div className="home-footer">
            <div className="social-media">
              <h5>Follow us on social media</h5>
              <p>Jump in the trenches with us and join our community on Telegram, Discord and Twitter.</p>
              <div className="social-icons">
                <a href="https://t.me/chickenderby" target="__blank"><img src={telegramIcon} alt="" /></a>
                <a href="https://discord.gg/chicken-derby" target="__blank"><img src={discordIcon} alt="" /></a>
                <a href="https://twitter.com/intent/user?screen_name=chickenderbycom" target="__blank"><img src={twitterIcon} alt="" /></a>
              </div>
            </div>
            <div className="faq">
              <h5>FAQ</h5>
              <ExpansionPanel data={faq} multiple />
              {/* <a>When is the claim and launch of $BAWK?</a>
              <a>How do I claim my $BAWK?</a>
              <a>Where can I contact support?</a> */}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function PrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: 'block' }}
      onClick={onClick}
    >
      <img
        className="custom-arrow-icon"
        src={arrowLeft}
        alt=""
      />
    </div>
  );
}

function NextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: 'block' }}
      onClick={onClick}
    >
      <img
        className="custom-arrow-icon"
        src={arrowRight}
        alt=""
      />
    </div>
  );
}
