import React from "react";
import "./styles.css";
import chickenImg from "../../assets/images/presale/chicken.png";
import twitter from "../../assets/images/presale/twitter.png";
import share from "../../assets/images/presale/link-angled.png";

function PresaleDashboardValidate() {
  return (
    <div className="presale-wrapper">
      <div className="container">
        <img className="chicken-img" src={chickenImg} alt="chicken" />
        <div className="header-div">
          <text className="header-class">You are not eligible</text>
        </div>
        <div className="wallet-addr-div">
          <a href="#" className="wallet-addr">
            0x402E35665134eEc4531AF981D46EBba588F9A3bc
          </a>
        </div>

        <div className="got-invite">
          <p className="header-class have-invitation-text">
            Have an invitation code?
          </p>
          <p className="whitelist-steps-text">
            To get whitelist, do 3 simple steps
          </p>
          <div className="input-wrapper">
            <label>1.</label>
            <div className="presale-dashboard-input-code-div">
              <input
                className="input-text"
                placeholder="Enter the invitation code"
              />
              <p className="code-taken-text">Code is taken</p>
            </div>
          </div>
          <div className="input-wrapper">
            <label>2.</label>
            <div className="presale-dashboard-input-code-div">
              <button className="twitter-btn" type="button">
                Connected
                <div className="twitter-btn-divider" />
                <div className="twitter-icon-div-presale">
                  <div className="twitter-btn-divider-mob" />
                  <img src={twitter} alt="twitter" />
                </div>
              </button>
              <p className="code-taken-text">Connect the tweeter</p>
            </div>
          </div>
          <div className="input-wrapper">
            <label>3.</label>
            <div className="presale-dashboard-input-code-div">
              <div className="like-retweet-div">
                <a href="#">Like and Retweet post</a>
                <div className="like-retweet-divider" />
                <div className="twitter-icon-div-presale">
                  <div className="twitter-btn-divider-mob" />
                  <img src={share} alt="share" />
                </div>
              </div>
              <p className="code-taken-text">Like the post </p>
            </div>
          </div>
          <div className="confirm-button-div">
            <button className="button" type="button">
              Confirm
            </button>
          </div>
        </div>
        <div className="wrapper-div">
          <p className="text-div">
            Only Golden Ticket and NFT holders have access to the BAWK presale.
          </p>
          <p className="text-div add-more-nfts">
            You can add more NFTs to your wallet by
            <a href="#" className="buy-text">
              buying here
            </a>
          </p>
          <p className="already-on-the-list">Already on the list?</p>
          <p className="text-div golden-ticket">
            Did you win a Golden Ticket, then please check again in a few days.
            Our team is adding the Golden Ticket winners to our list at the end
            of each day.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PresaleDashboardValidate;
