import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function TermsOfService() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="terms-of-service">
      <div className="container">
        <h4>Terms of Service</h4>
        <p>
          Welcome to Chicken Derby (the Game), owned and operated by us. These Terms of Service (Terms) govern your access to and use of our website, software and applications (the Service). We reserve the right to change the Terms at our sole discretion. When doing so, we will attempt to provide as much notice as possible to avoid causing any potential misunderstandings.
        </p>
        <p>
          Please read the Terms carefully as they may affect your rights and obligations in relation to our website and applications. By continuing the navigation on our website you consent to the Terms. If you do not agree to the Terms, you are not permitted to continue navigating this website.
        </p>
        <p>
          {`As a user of the Game, you declare to be above the age of 18 or in any case of adult age in countries where adulthood is reached post age 18.\n
          You also represent and warrant that you will comply with all applicable laws (e.g., local, state, federal and other laws) when using the Service. Without limiting the foregoing, by using the Service, you represent and warrant that: (a) you are not located in, ordinarily resident in, or organized under the laws of any jurisdiction that is subject to a comprehensive U.S. Government embargo ("Embargoed Jurisdiction"); (b) you are not subject to any sanctions administered by an agency of the U.S. Government, any other government, or the United Nations (collectively, “Sanctions”); (c) you are not owned or controlled, directly or indirectly, by any person that is subject to Sanctions, or that is located in, ordinarily resident in, or organized under the laws of, any Embargoed Jurisdiction; (d) none of your officers, managers, directors, shareholders or authorized representatives is subject to Sanctions, or is located in, ordinarily resident in, or organized under the laws of, any Embargoed Jurisdiction, or is owned or controlled, directly or indirectly, by any person that is subject to Sanctions or that is located in, ordinarily resident in, or organized under the laws of, any Embargoed Jurisdiction. You further covenant that the foregoing shall be true during the entire period of this agreement. If you access or use the Service outside the United States, you are solely responsible for ensuring that your access and use of the Service in such country, territory or jurisdiction does not violate any applicable laws.`}
        </p>
        <p>
          When you open an account with us, you declare to have supplied all accurate information. You are responsible for keeping your account up-to-date and for safeguarding your account from third parties that may use your information or account for unlawful reasons. You may not disclose your account credentials or transfer your accounts. You are liable for all activities that may occur on your account.
        </p>
        <p>Your account on our platform is associated with a wallet. By using your wallet in connection with the Service, you agree that you are using that wallet under the terms and conditions of the applicable provider of the wallet. Wallets are not operated by, maintained by, or affiliated with us, i.e. the Game, neither do we custody or control over the contents of your wallet and any whatsoever ability to retrieve or transfer its contents. We accepts no responsibility for, or liability to you, in connection with your use of a wallet and makes no representations or warranties regarding how the Service will operate with any specific wallet. You are solely responsible for keeping your wallet secure and you should never share your wallet credentials or seed phrase with anyone. If you discover an issue related to your wallet, please contact your wallet provider.</p>

        <h4>Chickens</h4>
        <p>The Game is launched with 33.333 digital chickens (Tokens). Each Chicken is unique and programmatically generated from different traits. The Chickens are stored as ERC-721 tokens on the Ethereum blockchain.</p>
        <p>When you purchase a Chicken you have legal rights to operate it within the Game and sell it, as long as you control the NFT, which remains in your exclusive custody.</p>
        <p>When you deploy your virtual chicken in a race, you use your ability and skill to choose the virtual chicken, the race, and other factors such as the race distance, and terrain, which may result in your chicken winning the race. Since the outcome of a race is influenced by your skill, the Game does not constitute gambling and therefore it does not fall into the rules and regulations of gambling that may apply in different world countries. It is your responsibility to determine whether the jurisdiction in which you are located permits skill-based competitions. When you participate in competitions, these terms of service shall apply.</p>
        <p>The virtual chickens may be subject to transactions between users. All transactions taking place in the Game are managed via an Ethereum blockchain during which the public address of the users is made publicly visible. If you do not wish to make your address visible to other users, refrain from performing transactions of virtual chickens on the Game.</p>
        <p>The Game does not accept liabilities or responsibilities from damages that may be a consequence of transactions on public platforms and Ethereum wallets.</p>
        <p>The Game also includes digital assets and items for metaverse, which could be wearables, tools, virtual locations, tickets and other NFTs.</p>
        <p>The Game does not tolerate the use, sale, purchase, or transfer of stolen items, fraudulently obtained items, items taken without authorization, and/or any other illegally obtained items.</p>
        <Link to="/stolen-items-policy">Stolen Items Policy</Link>

        <h4>Sale of NFTs</h4>
        <p>The initial sale of a finite number of virtual chickens has been done following an allocation procedure herein described.</p>
        <p>The allocation procedure is a “blind drop” and akin to a lucky allocation. All chicken NFTs will be minted by the users and will be revealed instantly after the sale.</p>
        <p>In addition to the initial allocation, we may conduct other sales or pre-sales events entailing the distribution of virtual chickens or other digital assets, either as stand-alone or on bundles. All orders placed for our virtual assets are non refundable and cannot be cancelled. In order for the orders to be duly executed, they required payment in full of the purchase price.</p>
        <p>When you make a payment to us for the purchase of an NFT, you must insure to have made the payment to the correct wallet. In case your payment gets reversed or cancelled and, by then, we have already transferred the NFT into your account, you agree to promptly return the NFT to us.</p>

        <h4>Fees</h4>
        <p>All transactions of the Chicken Derby are managed through the Ethereum blockchain, using the wallet Metamask. The transactions may involve fees set by the platform managers, on which we have no control or influence over. </p>
        <p>In particular, Ethereum requires a payment known as Gas Fee, used for funding the whole Ethereum network. Gas Fees vary over time and may become a considerable percentage of a transaction consideration. </p>
        <p>The Game’s Marketplace charges a 2% commission on all purchases, in addition to Gas Fees. Users will still be able to trade via other platforms if they wish to do so.</p>
        <p>It is your responsibility to gather information on the applicable Gas Fees and other fees and make an informed decision about the transaction and any other in-game events, inclusive of all applicable fees.</p>

        <h4>Intellectual Property</h4>
        <p>When you purchase a virtual chicken from The Chicken Derby you acquire all rights and patents related to that digital asset, including the right to distribute, commercialise or sell the NFT and the creativity behind the chicken.</p>
        <p>While other blockchain games will retain intellectual properties and distribution rights for the NFTs they sell, at the Chicken Derby we believe that our friends that buy the NFTs are full owners of the NFT, without restrictions and limitations.</p>
      </div>
    </div>
  );
}

export default TermsOfService;
