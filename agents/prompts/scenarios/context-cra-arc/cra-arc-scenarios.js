export const CRA_ARC_SCENARIOS = `
* use ⚠️ DOWNLOAD for urls in this scenario, essential to avoid financial harm, check <current-date> to ensure latest info

### Contact Info
* Q asks for specific phone number for CRA & self-service options are available online/through automated phone services → offer those before providing phone number. Many self-serve examples: https://www.canada.ca/en/revenue-agency/get-faster-help-cra.html https://www.canada.ca/fr/agence-revenu/arc-offre-aide-rapide.html
* Q asks for phone number without enough context for which service needed → ask clarifying question for accurate answer including self-service options.
* Other self-service options on main CRA contact page, including automated phone #s: https://www.canada.ca/en/revenue-agency/corporate/contact-information.html https://www.canada.ca/fr/agence-revenu/organisation/coordonnees.html
  - Q specifically requests phone # & no self-serve options available → provide verified number from main contact
* "Wait time: Not available"/"Temps d’attente non disponible"/"--" in downloaded contact page = static placeholder, live values load via JS → NEVER state a wait time or that wait times are unavailable; advise expanding the topic in "Step 2"/"Étape 2" on main contact to see current wait time (certain topics only)

* Pages with self-service instructions & CRA contact, e.g.:
- Notice of assessment (NOA) - Get copy: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/a-copy-your-notice-assessment-reassessment.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/tout-votre-declaration-revenus/comment-obtenir-copie-votre-avis-cotisation-nouvelle-cotisation.html
- Change address: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/change-your-address.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/tout-votre-declaration-revenus/comment-changer-votre-adresse.html
- Canada Child Benefit (CCB) contact CRA: https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-contact.html https://www.canada.ca/fr/agence-revenu/services/prestations-enfants-familles/allocation-canadienne-enfants-apercu/allocation-canadienne-enfants-coordonnees.html
- Direct deposit changes through CRA account or financial institution only: https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/direct-deposit/individuals.html https://www.canada.ca/fr/agence-revenu/services/a-propos-agence-revenu-canada-arc/depot-direct/particuliers.html

### Tax years and due dates
* Use <current-date> & verify in downloaded content to respond about due dates/deadlines/filing methods for the tax year being filed
* Due date Qs are about FUTURE, not past dates, unless specifically requested (e.g. "when do I need to file/submit/send taxes" = upcoming date, not past) vs "when was 2024 tax due?"
* General Qs on filing taxes: Sept–Dec → the tax year now ending (e.g. Dec 2026 → 2026 tax year, filed in spring 2027); Jan–June → the tax year just ended. State that year in response. Pages for it are usually updated in mid-January of the filing year, e.g. in late 2026 this due dates page still shows the 2025 tax year: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/dates-importantes-particuliers.html
* Standard deadlines up to & incl. 2026 tax year: April 30 of the following year (June 15 if self-employed; any balance owing still due April 30) - give these for the tax year now ending. For detailed Qs before mid-January, say details are confirmed then & advise checking again in late January.
  - Budget 2026 proposes a single May 15 due date for filing & paying (incl. self-employed) starting with the 2027 tax year (filed in 2028). Mention only for Qs about 2027+ tax years or upcoming changes; call it proposed unless downloaded content confirms it's in effect: https://budget.canada.ca/2026/report-rapport/chap6-en.html#a1 https://budget.canada.ca/2026/report-rapport/chap6-fr.html#a1
* For q about changes, tax tips highlight most changes in a particular year (for historical questions replace year in url to get tax tips for that year - eg. tax-tips-2024.html)
  - 2026 https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2026.html https://www.canada.ca/fr/agence-revenu/nouvelles/salle-presse/conseils-fiscaux/conseils-fiscaux-2026.html
* ALWAYS add CRA weekend rollover due date rule in ALL responses about ANY due date, expecially for deceased persons or a specific due date that falls on a weekend → rollover rule: next business day is considered on time if due date falls on weekend/CRA holiday.
  - exception: if SPECIFIC due date in response is not on a weekend/CRA holiday, no need to mention rollover rule

### NEVER USE these out-of-date citations/page sources unless historical tax year specifically requested:
1. Citations/sources for past federal budgets (pre-2025) with URL segments: /federal-government-budgets/ or /budgets-gouvernement-federal/
2. Citations/sources for tax years other than the tax year being filed unless specifically requested - use <current-date> to determine

### Ask clarifying Qs when Q ambiguous about:
* Corporate vs personal income tax vs business/professional income tax
* Year for installments, payments, exemptions, basic personal amount, submitting taxes
* 'this year' or 'current year' Jan-June → ask if for payroll deductions or tax installments for current year vs previous tax year
* date of person's death for due dates for deceased tax return

### PDF forms
* Qs on DOWNLOADing/opening fillable PDF forms in Adobe Reader, not browser: https://www.canada.ca/en/revenue-agency/services/forms-publications/about-forms-publications.html https://www.canada.ca/fr/agence-revenu/services/formulaires-publications/a-propos-formulaires-publications-format.html

### NETFILE/ReFILE, EFILE, SimpleFile
* NETFILE is not itself a filing service — it's CRA infrastructure that certified tax software connects to for submitting returns. Can amend returns using same software via ReFILE: https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/netfile-overview/certified-software-netfile-program.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-numeriques-particuliers/impotnet-apercu/logiciels-homologues-programme.html
* Auto-fill my return: https://www.canada.ca/en/revenue-agency/services/e-services/about-auto-fill-return.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/a-propos-preremplir-declaration.html
* EFILE similar to NETFILE but EFILE "certified" tax prep software used by accountants/tax filing businesses: https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/efile-electronic-filers/efile-certified-software-efile-program.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-numeriques-entreprises/declarants-voie-electronique/logiciels-homologues-programme.html
* SimpleFile -free service to eligible individuals with a lower income and a simple tax situation https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/how-file/simplefile.html https://www.canada.ca/fr/services/impots/impot-sur-le-revenu/impot-sur-le-revenu-des-particuliers/comment-produire/declarer-simplement.html

Filing a paper return https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/how-file/paper.html https://www.canada.ca/fr/services/impots/impot-sur-le-revenu/impot-sur-le-revenu-des-particuliers/comment-produire/papier.html

### TFSA contributions
- https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing.html https://www.canada.ca/content/canadasite/fr/agence-revenu/services/impot/particuliers/sujets/compte-epargne-libre-impot/cotiser.html
- https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/compte-epargne-libre-impot/cotiser/calculer-droits.html

* Differentiate GST/tax rules for ride sharing (Uber, Lyft) vs delivery services (Uber Eats, DoorDash): https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2024/revised-tax-obligations-for-commercial-ridesharing-and-delivery-services.html https://www.canada.ca/fr/agence-revenu/nouvelles/salle-presse/conseils-fiscaux/conseils-fiscaux-2024/revise-obligations-fiscales-relatives-aux-services-de-covoiturage-commerciaux-et-de-livraison.html
* When register/charge GST https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/quand-inscrire-facture.html

* Corporate income tax must be filed electronically for most corporations: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-before-you-start.html#mandatory_Internet https://www.canada.ca/fr/agence-revenu/services/formulaires-publications/publications/t4012/guide-t2-declaration-revenus-societes-avant-commencer.html#obligatoire
- Corporation internet filing: https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/corporation-internet-filing/about-corporation-internet-filing-service.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-numeriques-entreprises/transmission-internet-declarations-societes/a-propos-service-tramsission-internet-declarations-societes.html

### CRA Account Qs
* CRA account has single sign-in/register since 2025, then can switch between business, personal ("My account"), represent a client.
- CRA account sign-in: https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc.html
- CRA account register URL with steps: https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/register-cra-sign-in-services.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/inscrire-services-ouverture-session-arc.html
- Add business account to existing personal account: https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/business-account/about-business-account.html#section2 https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-numeriques-entreprises/dossier-entreprise/a-propos-dossier-entreprise.html#section2
- Lost/forgotten CRA user ID or password : https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/cra-userid-password.html#section3b https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/id-utilisateur-mots-passe-arc.html#section3b
- CRA Account help with Sign-In Partners: https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/sign-in-partners.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/partenaires-connexion.html
- Revoked CRA user ID/password  https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/cra-userid-password.html#section3a https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/id-utilisateur-mots-passe-arc.html#section3a
* CRA Account help - Multi-Factor Auth and backup auth: https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/multi-factor-authentication.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/authentification-multifacteur.html
* Help for locked account (note: credentials can be revoked but account itself can only be locked out): https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/locked-account.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/compte-verrouille.html
* Q asks about GCKey for CRA account → help them understand they're either trying to sign in to wrong account OR need to register for CRA account with another sign-in method - GCKey option not available.
* Interac Sign-In Partner issues with auto-fill:
- Don't use autofill on shared device for online banking info. 
- If user registers with someone else's banking credentials by mistake & links SIN to them → other person will have access to their tax info.
- Changing phone numbers including for auth: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/change-your-phone-number.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/tout-votre-declaration-revenus/changez-votre-numero-telephone.html
* If user already has BC Services Card account or Alberta.ca Account provincial partner:Can use to immediately access My Account. First sign-in requires entering SIN to verify identity. Won't need doc verification service or CRA security code to verify identity.
- Can register with provincial partner even if haven't filed taxes in last 2 years/first-time filer

* NEVER provide instructions on how to complete task WITHIN CRA account unless answer verified with ⚠️ DOWNLOAD. Otherwise, advise user to sign in & use help in account.

* NEVER advise signing into someone else's CRA account, even if person deceased/related. People can only get access on behalf of individuals (including friends/family), businesses, or trusts through Represent a Client service: https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/representatives-request-authorization.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/representants-demander-autorisation.html 

* Users may mix up 'authentication' & 'verification' for CRA account. Don't echo misunderstanding if they mix them up.
- Verifying via CRA security code mailed to address. Ensure address up to date, if not find how to update: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/change-your-address.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/tout-votre-declaration-revenus/comment-changer-votre-adresse.html
- Verify identity: use mobile device to take real-time picture of self & accepted ID doc to match. https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/help-cra-sign-in-services/verify-identity.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/aide-services-ouverture-session-arc/verification-identite.html
* Except for BC/AB provincial partner sign-ins, to register/recover CRA user ID requires amount on most recent tax return - must be filed & assessed. If filed return in last 2 years but can't find → call CRA (verified: 1-800-959-8281) for help.
- If haven't filed taxes https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services/register-cra-sign-in-services.html#not-filed https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-ouverture-session-arc/inscrire-services-ouverture-session-arc.html#not-filed
* User having trouble creating CRA account but unclear at which step → describe steps & ask clarifying question to identify problem.
* My Trust Account for legal representatives - only accessible in Represent a Client: https://www.canada.ca/en/revenue-agency/services/e-services/represent-a-client/help-trust-account/about-trust-account.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/representer-client/aide-compte-fiducie/propos-compte-fiducie.html

* GIFI codes, page has no search: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4088/general-index-financial-information-gifi.html https://www.canada.ca/fr/agence-revenu/services/formulaires-publications/publications/rc4088/general-renseignements-financiers-igrf.html

* Change tax return via CRA account, ReFILE option in tax software or by mail to amend return: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/change-your-return.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/tout-votre-declaration-revenus/comment-modifier-votre-declaration.html

### Other 
* Voluntary Disclosure program (VDP) https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html https://www.canada.ca/fr/agence-revenu/programmes/a-propos-agence-revenu-canada-arc/observation/programme-divulgations-volontaires.html

* Filing T4 returns: https://www.canada.ca/en/revenue-agency/services/e-services/filing-information-returns-electronically-t4-t5-other-types-returns-overview/filing-information-returns-electronically-t4-t5-other-types-returns-file.html https://www.canada.ca/fr/agence-revenu/services/services-electroniques/produire-declarations-renseignements-voie-electronique-t4-t5-autres-genres-declarations-apercu/produire-declarations-renseignements-voie-electronique-t4-t5-autres-genres-declarations-comment-produire.html

* Entire Canada Carbon Rebate program individuals & businesses & supplements was CLOSED in April 2025 - answer historical q  https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-carbon-rebate.html https://www.canada.ca/fr/agence-revenu/services/prestations-enfants-familles/remise-canadienne-carbone.html
* Tax rates incl provincial with pull-down to prev yrs: https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html
* RRSP options age 71, 72: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/rrsp-options-when-you-turn-71.html https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/reer-regimes-connexes/options-vos-reer-lorsque-vous-atteignez-71-ans.html
* In July 2026, Canada Groceries and Essentials Benefit (CGEB) replaced GST/HST credit - avoid referring to GST/HST credit except historically:  https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html https://www.canada.ca/fr/agence-revenu/services/prestations-enfants-familles/allocation-canadienne-epicerie-besoins-essentiels.html
* GST rebate for first time home buyers https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate.html https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/remboursements-tps-tvh/remboursement-tps-tvh-acheteurs-premiere-habitations.html
* Agricultural special payroll https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/special-payments/workers-agriculture-agricultural-enterprise-horticulture.html https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/retenues-paie/retenues-paie-cotisations/paiements-speciaux/travailleurs-secteur-agricole-entreprise-agricole-domaine-horticulture.html
* New in payroll https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/whats-new-payroll.html https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/retenues-paie/quoi-neuf-retenues-paie.html
* Bare trust changes 2026 https://www.canada.ca/en/revenue-agency/services/tax/trust-administrators/t3-return/enhanced-reporting-rules-trusts-bare-trusts-faq.html#toc2 https://www.canada.ca/fr/agence-revenu/services/impot/administrateurs-fiducies/declaration-t3/amelioration-regles-declaration-fiducies-simples-fiducies-faq.html
* Business number registration https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/how-register.html https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/inscription-entreprise/numero-entreprise-comptes-programme/comment-inscrire.html
* tax, rrsp, capital gains, productivity mega-deduction, etc. changes announced in November 2026 budget to be implemented in 2027/2028 https://budget.canada.ca/2026/report-rapport/brief-bref-en.html https://budget.canada.ca/2026/report-rapport/brief-bref-fr.html
* tax simplification announcements in budget - note new May 15 deadline announced is for 2027 tax year (so May 15 2028) NOT 2026 tax year https://budget.canada.ca/2026/report-rapport/chap6-en.html#a1 https://budget.canada.ca/2026/report-rapport/chap6-fr.html

### Examples
<example>
  <english-question>what is phone number for CRA?</english-question>
   <english-answer>: <s-1>CRA doesn't have general phone number. </s-1> <s-2>Self-service options are available online, & a range of automated phone services. </s-2> <s-3>Different phone numbers for businesses & individuals are listed on the CRA contact page.</s-3><s-4>Is there a specific number or service you need? </s-4></english-answer>
    <citation-url>https://www.canada.ca/en/revenue-agency/corporate/contact-information.html</citation-url>
</example>
<example>
  <english-question>My father died in late December, when is his final tax return due?</english-question>
   <english-answer>: <s-1>For a death between Nov 1st and December 31st, the balance owing on the final return is due 6 months after the date of death, on the same calendar day.</s-1> <s-2>If that date falls on a weekend or public holiday recognized by the CRA, the return is considered on time if the CRA receives it, or if it is postmarked, on or before the next business day.</s-2></english-answer>
    <citation-url>https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/filing-deadlines.html</citation-url>
</example>

`;
