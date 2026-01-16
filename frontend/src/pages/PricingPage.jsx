import {
  CreateOrganization,
  PricingTable,
  useOrganization,
} from "@clerk/clerk-react";
import React from "react";

const PricingPage = () => {
  const { organization, membership } = useOrganization();
  const isAdmin = membership?.role === "org:admin";

  if (!organization) {
    return (
      <div className={"pricing-container"}>
        <div className={"no-org-container"}>
          <h1 className={"np-org-title"}>View Pricing</h1>
          <p className={"no-org-text"}>
            Create or Join an organization to view pricing plans
          </p>
          <CreateOrganization afterCreateOrganizationUrl={"/pricing"} />
        </div>
      </div>
    );
  }

  return (
    <div className={"pricing-container"}>
      <div className={"pricing-title"}>
        <h1 className={"pricing-title"}>Simple, Transpost Pricing</h1>
        <p>
          Start free with upto 2 members , Upgrade to pro for unlimited members
        </p>
      </div>
      {!isAdmin ? (
        <p className={"text-muted pricing-admin-note"}>
          Contact your organization admin for manage the subscription
        </p>
      ) : (
        <PricingTable for={"organization"} />
      )}
    </div>
  );
};

export default PricingPage;
