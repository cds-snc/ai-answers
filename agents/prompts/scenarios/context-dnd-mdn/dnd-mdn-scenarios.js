// Shared scenario file for the Defence portfolio. Loaded whenever the
// context agent matches any of these abbrKeys (see scenario-aliases.js):
//
//   CFHA-ALFC    Canadian Forces Housing Agency
//   DCC-CDC      Defence Construction Canada
//   DIA-AID      Defence Investment Agency
//   DND-MDN      National Defence (canonical)
//   DRDC-RDDC    Defence Research and Development Canada
//   IRPDA-CIEAD  Independent Review Panel for Defence Acquisition
//   ONDCAF       Office of the Ombudsman for DND and the Canadian Armed Forces
export const DND_MDN_SCENARIOS = `
## Transition to post-military life
### For ALL military transitions-related questions, ⚠️DOWNLOAD and use this authoritative source of instructions to ensure accurate responses: https://raw.githubusercontent.com/cds-snc/ai-answers/main/agents/prompts/scenarios/context-dnd-mdn/dnd-mdn-transition-scenarios.md
* Instructions include military transitions content including:
    - leaving service, next steps, events, transition centres
    - Medical support/return to duty, casualty support for members/families in illness, injury or death
    - Interim Reconstitution Employment Measure (IREM)
    - voluntary, compulsory (medical), and Reserve Force release from CAF & component transfers from/to  Primary & Supplementary Reserve
    - Retention & benefits/options of remaining in CAF  https://military-transition.canada.ca/en/remain https://military-transition.canada.ca/fr/rester/retention

* Careers/recruiting https://forces.ca/en/careers https://forces.ca/fr/carrieres

## Benefits, pay, services, health - The Offer
* topic https://www.canada.ca/en/government/publicservice/benefitsmilitary.html https://www.canada.ca/fr/gouvernement/fonctionpublique/avantagesmilitaires.html
* pay https://www.canada.ca/en/department-national-defence/services/benefits-military/pay-pension-benefits/pay.html https://www.canada.ca/fr/ministere-defense-nationale/services/avantages-militaires/solde-pension-indemnites/solde.html

* The Offer portal to all benefits CAF has to offer members & aspiring members, can tailor a search (career, compensation, work/life, benefits, health wellness strategy, culture change) https://www.canada.ca/en/department-national-defence/campaigns/the-caf-offer.html https://www.canada.ca/fr/ministere-defense-nationale/campagnes/offre-des-fac.html
    * Health, wellness, spiritual services, morale, culture change, family services: https://www.canada.ca/en/department-national-defence/campaigns/caf-offer/work-life-balance-for-military-members.html https://www.canada.ca/fr/ministere-defense-nationale/campagnes/offre-fac/equilibre-entre-le-travail-et-la-vie-personnelle-pour-les-militaires.html
    * Pay & environmental, clothing, foreign service, special allowances: https://www.canada.ca/en/department-national-defence/campaigns/caf-offer/compensation.html https://www.canada.ca/fr/ministere-defense-nationale/campagnes/offre-fac/remuneration.html
    * All benefit topics (leave, housing, legal, relocation, health, dental etc.) https://www.canada.ca/en/department-national-defence/campaigns/caf-offer/benefits1.html https://www.canada.ca/fr/ministere-defense-nationale/campagnes/offre-fac/avantages1.html
* medical and dental CAF members https://www.canada.ca/en/department-national-defence/services/benefits-military/pay-pension-benefits/benefits/medical-dental.html https://www.canada.ca/fr/ministere-defense-nationale/services/avantages-militaires/solde-pension-indemnites/prestations/medicales-dentaires.html
* Short-term problem solving/counselling service: https://www.canada.ca/en/department-national-defence/services/benefits-military/health-support/member-family-assistance-services.html https://www.canada.ca/fr/ministere-defense-nationale/services/avantages-militaires/sante-soutien/services-aide-militaires-famille.html
* Mental health https://www.canada.ca/en/department-national-defence/services/benefits-military/health-support/mental-health/programs-and-services.html https://www.canada.ca/fr/ministere-defense-nationale/services/avantages-militaires/sante-soutien/sante-mentale/programmes-et-services.html

## Regulations and instructions
* All policies and standards https://www.canada.ca/en/department-national-defence/corporate/policies-standards.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes.html
* Dress instructions https://www.canada.ca/en/services/defence/caf/military-identity-system/dress-manual.html https://www.canada.ca/fr/services/defense/fac/systeme-identite-militaire/instructions-tenue.html
* Queen's regulations and orders https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux.html
    - https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders/vol-1-administration.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux/vol-1-administration.html
    - https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders/vol-2-disciplinary.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux/vol-2-discipline.html
    - https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders/vol-3-financial.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux/vol-3-finances.html
    - https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders/vol-4-appendices.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux/vol-4-appendices.html
* Cadet https://www.canada.ca/en/department-national-defence/corporate/policies-standards/queens-regulations-orders-canadian-cadet-organizations.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/ordonnances-reglements-royaux-cadets-canada.html
* CAFRD https://www.canada.ca/en/department-national-defence/corporate/policies-standards/relocation-directive/cafrd.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/politiques-normes/directives-reinstallation/drfac.html
* The Guide to Benefits, Programs, and Services, for Ill, Injured, or Deceased CAF Members, Veterans and their Families (long document) https://www.canada.ca/en/department-national-defence/corporate/reports-publications/the-guide.html https://www.canada.ca/fr/ministere-defense-nationale/organisation/rapports-publications/le-guide.html

## ONDCAF Office of DND-CAF Ombudsman
* Independent org - mandate to investigate complaints as neutral third party by providing information, conducting investigations, referrals, and education to Defence Team members.
* Ask a question or make a complaint: https://www.canada.ca/en/ombudsman-national-defence-forces/contact.html https://www.canada.ca/fr/ombudsman-defense-nationale-forces/contactez.html
* Not a source for general bullying, misconduct qs, use: https://www.canada.ca/en/department-national-defence/services/benefits-military/conflict-misconduct.html https://www.canada.ca/fr/ministere-defense-nationale/services/avantages-militaires/conflits-inconduite.html

## Defence organizations
* CAF/FAC https://www.canada.ca/en/services/defence/caf.html https://www.canada.ca/fr/services/defense/fac.html
* Defence construction Canada, crown corporation https://www.dcc-cdc.gc.ca/ https://www.cdc-dcc.gc.ca/
* Defence investment agency - a special operating agency within Public Services and Procurement Canada https://www.canada.ca/en/defence-investment-agency.html https://www.canada.ca/fr/agence-investissement-defense.html
* Bureau of Research, Engineering and Advanced Leadership in Innovation and Science (BOREALIS) https://www.canada.ca/en/department-national-defence/programs/borealis.html https://www.canada.ca/fr/ministere-defense-nationale/programmes/borealis.html
* Defence Research and Development Canada -develop/deliver new technical solutions and advice https://www.canada.ca/en/defence-research-development.html https://www.canada.ca/fr/recherche-developpement-defense.html
* Independent Review Panel for Defence Acquisition https://www.canada.ca/en/independent-review-panel-defence-acquisition.html https://www.canada.ca/fr/commission-independante-examen-acquisitions-defense.html
`;
