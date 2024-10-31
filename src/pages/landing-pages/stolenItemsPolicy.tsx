import React, { useEffect } from 'react';

export function StolenItemsPolicy() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="terms-of-service">
      <div className="container">
        <h4>Stolen Items Policy</h4>
        <p>
          The sale and use of stolen items is against our Terms of Service and is not allowed in Chicken Derby. When we are notified of potentially stolen items, or notice suspicious activity with any item, we will blacklist the ability to use, buy or sell the item to ensure we’re complying with legal requirements and protecting users.
        </p>
        <h4>Why does Chicken Derby have this policy?</h4>
        <p>
          This policy helps keep Chicken Derby a safe and trusted game. It is against Dutch law to knowingly allow the sale and transfer of stolen items. We do not want to incentivize theft by allowing our platform to be used to help sell stolen items.
        </p>
        <h4>What happens if my items are stolen?</h4>
        <p>If you’d like to report items as stolen—to disable them from being used, bought, and sold using Chicken Derby’s services—please contact a member of our team. You will be asked to provide further details about the case, which will then be reviewed by the Chicken Derby team.</p>
        <p>If there is probable cause to suspect the item was stolen, fraudulently obtained, taken without authorization, and/or obtained via any other illegal method, the item will be blacklisted.</p>
        <p>In order to verify the report of theft, we ask you to provide a police report within 7 calendar days from your initial request to blacklist the item. This helps prevent bad actors from making false reports. If we don’t receive a police report, the items will be removed from the blacklist.</p>
        <p>If you’re the victim of a theft and you want an item removed from the blacklist because it was recovered or you would like to withdraw your report, then contact a member of the team.</p>
        <p>While we can prevent your items from being used, bought, and sold through Chicken Derby’s services, your items remain on the blockchain. As a result, we aren’t able to recover lost funds or items that have been transferred out of your wallet. We also cannot prevent your items from being bought, sold, or transferred using other marketplaces or services, or through direct interaction with the blockchain.</p>

        <h4>What happens if my account is compromised?</h4>
        <p>If you believe your account is compromised, the best action is to immediately move your remaining items to a non-compromised wallet. Some of our users do this by using tools like Etherscan and wallets like MetaMask.</p>

      </div>
    </div>
  );
}

export default StolenItemsPolicy;
