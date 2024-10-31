import React from 'react';
import './styles.css';
import ChickenIcon from '../../assets/images/marketPlaceBreeding/Frame 4.png';
import SearchIcon from '../../assets/images/marketPlaceBreeding/search.png';
import ImgDropDown from '../../assets/images/marketPlaceBreeding/Icon .png';
import ChickenImg from '../../assets/images/marketPlaceBreeding/chicken.png';
import coinImg from '../../assets/images/presale/coin.png';
import Henvector from '../../assets/images/marketPlaceBreeding/Vector.png';

function MarketPlaceBreeding() {
  const buttonData = [
    {
      title: 'All',
    },
    {
      title: 'Foals',
    },
    {
      title: 'Racing',
    },
    {
      title: 'Retired',
    },
  ];
  const chickenData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  function ButtonComp(data: any) {
    return (
      <button className="btn-marketplace" type="button">
        {data.data.title}
        <img src={ChickenIcon} alt="chickenIcon" />
      </button>
    );
  }
  function ChickenCardComp() {
    return (
      <div className="chick-card-wrapper">
        <div className="chick-card-img">
          <img src={ChickenImg} alt="market-pl-chick-img" />
        </div>
        <div className="market-pl-card-details">
          <p className="chick-crd-header">Chicken 16288</p>
          <p className="chick-crd-digit-val">
            0 (0-0-0)
            <span>Starts (W-P-S)</span>
          </p>
          <p className="lakenvelder-text-div">
            Lakenvelder
            <span>91%</span>
            Coober
          </p>
          <p className="owner-text-div">
            Owner
            <a href="#">FF814E</a>
          </p>
          <button type="button">
            Buy
            <span>03123.00</span>
            <img src={coinImg} alt="coin" />
          </button>
        </div>
        <div className="card-label-div">
          <p className="ready-2-race-text">Ready to race</p>
          <p className="hen-text">
            <img src={Henvector} alt="henVector" />
            Hen
          </p>
        </div>
        <div className="card-label-sec-div">A</div>
      </div>
    );
  }
  return (
    <div className="market-pl-wrapper">
      <div className="market-place-image-div">
        <div className="container">
          <p className="chicken-sale-text">Chicken For Sale</p>
          <div className="photo-finish-div" />
          <div className="search-div-wrapper">
            <div className="racing-tabs">
              {buttonData.map((val) => (
                <ButtonComp data={val} />
              ))}
            </div>
            <div className="search-div">
              <button type="button">
                <img src={SearchIcon} alt="searchIcon" />
              </button>
              <input placeholder="Search by name" />
            </div>
            <div className="filter-a2z-div">
              <div className="a2z-div">
                <input placeholder="A to Z" />
                <button className="a2z-btn" type="button">
                  <img src={ImgDropDown} alt="imgDropDown" />
                </button>
              </div>
              <button type="button">Filters</button>
            </div>
          </div>
        </div>
      </div>
      <div className="market-pl-img-div">
        <div className="container">
          {chickenData.map((val) => (
            <ChickenCardComp />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MarketPlaceBreeding;
