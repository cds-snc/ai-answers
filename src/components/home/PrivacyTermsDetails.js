// src/components/home/PrivacyTermsDetails.js
//
// The "Privacy and AI terms of use" expand-collapse above the question box.
// Its text mirrors the same section of the About page
// (public/content/about-en.md / about-fr.md), which is the official wording:
// change one, change the other.
import React from "react";
import { GcdsDetails } from "@gcds-core/components-react";
import { CanadaCaAccessibleLabel } from "../../utils/pronounceCanadaCa.js";

// Same URLs the About page links to.
const LINKS = {
  en: {
    act: "https://laws-lois.justice.gc.ca/eng/acts/O-3.01/",
    regulations: "https://laws.justice.gc.ca/eng/regulations/SOR-92-48/index.html",
    terms: "https://www.canada.ca/en/transparency/terms.html",
  },
  fr: {
    act: "https://laws-lois.justice.gc.ca/fra/lois/O-3.01/",
    regulations: "https://laws-lois.justice.gc.ca/fra/reglements/DORS-92-48/index.html",
    terms: "https://www.canada.ca/fr/transparence/avis.html",
  },
};

const PrivacyTermsDetails = ({ t, lang }) => {
  const links = LINKS[lang] || LINKS.en;

  // Same .split('{placeholder}') pattern as ScenarioSubmitInstructions.js:
  // the link is spliced into the translated sentence so each language keeps
  // its own word order.
  const [beforeAct, afterAct = ""] = t("homepage.privacy.language").split("{act}");
  const [beforeRegulations, afterRegulations = ""] = afterAct.split("{regulations}");
  const [beforeTermsLink, afterTermsLink = ""] = t("homepage.privacy.termsUse").split("{link}");

  return (
    <GcdsDetails
      detailsTitle={t("homepage.privacy.title")}
      className="mb-400"
    >
      <h3 className="mt-0 mb-200">{t("homepage.privacy.storageHeading")}</h3>
      <p className="mb-300">{t("homepage.privacy.storage")}</p>

      <h3 className="mb-200">{t("homepage.privacy.disclaimerHeading")}</h3>
      <p className="mb-300">{t("homepage.privacy.disclaimer")}</p>
      <p className="mb-300">{t("homepage.privacy.accuracy")}</p>

      <h3 className="mb-200">{t("homepage.privacy.languageHeading")}</h3>
      <p className="mb-300">
        {beforeAct}
        <a href={links.act}>{t("homepage.privacy.actLink")}</a>
        {beforeRegulations}
        <a href={links.regulations}>{t("homepage.privacy.regulationsLink")}</a>
        {afterRegulations}
      </p>

      <h3 className="mb-200">{t("homepage.privacy.termsHeading")}</h3>
      <p className="mb-300">{t("homepage.privacy.terms")}</p>
      <p className="mb-300">
        {beforeTermsLink}
        <CanadaCaAccessibleLabel
          as="a"
          href={links.terms}
          text={t("homepage.privacy.termsLink")}
          lang={lang}
        />
        {afterTermsLink}
      </p>
    </GcdsDetails>
  );
};

export default PrivacyTermsDetails;
