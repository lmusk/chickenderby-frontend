import React, { useContext, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { isLoggedInSelector } from "src/store/userWallet/selector";
import "./styles.css";
import { useThemeContext } from "src/contexts/theme";
import { CopyIcon } from "src/components/copy-icon";
import chickkenIcon from "../../assets/images/presale/chicken.png";

export function PresaleDashboard() {
  const dispatch = useDispatch();
  const { themeColors } = useThemeContext();

  const navigate = useNavigate();
  function clickHandler() {
    navigate("/presale-dashboard-validate");
  }
  return (
    <div className="main-wrapper">
      <div className="container">
        <div>
          <img className="chick-img" src={chickkenIcon} alt="chicken" />
        </div>
        <p className="presale-text-center">BAWK Golden Ticket Winner 🎉</p>
        <div className="wallet-addr-div">
          <a className="wallet-div" href="#">
            0x402E35665134eEc4531AF981D46EBba588F9A3bc
          </a>
        </div>
        <div className="share-invite-div">
          <p className="para-text">
            Congratulations, your wallet has been added to the $BAWK Golden
            Ticket presale list (DTC- direct to contract).
          </p>
        </div>
        <p className="para-text-tba">Presale Date TBA</p>
        <div className="share-invite">
          <h3 className="share-invite-header">Share your invite code </h3>
          <p className="share-text">
            As a holder of the golden ticket you get 3 single-use codes to share
            with your friends and communities! Spread the BAWK Love!
          </p>
          <div className="spread-bawk-love">
            <div className="bawk-one">
              <p>35665134</p>
              <p className="liner" />
              <CopyIcon color={themeColors.presaleDashboardCopyIcon} />
            </div>
            <div className="bawk-one">
              <p>35665134</p>
              <p className="liner" />
              <CopyIcon color={themeColors.presaleDashboardCopyIcon} />
            </div>
            <div className="bawk-one">
              <p>35665134</p>
              <p className="liner" />
              <CopyIcon color={themeColors.presaleDashboardCopyIcon} />
            </div>
          </div>
        </div>
        <h4 className="bonus-text-tba">Bonus</h4>
        <p className="nift-holder">
          To make things EVEN JUICIER, all our NFT Holders get an automatic 10%
          Bonus on their purchase of
          <text className="bwak-text"> BAWK!</text>
        </p>
        <button
          className="buy-button"
          type="button"
          onClick={() => clickHandler()}
        >
          Buy NFT for bonus
        </button>
      </div>
    </div>
  );
}
