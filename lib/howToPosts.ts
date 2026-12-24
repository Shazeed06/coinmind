import type { Post } from "./data";

export const howToPosts: Post[] = [
  {
    slug: "how-to-file-itr-online-salaried",
    title: "How to File ITR Online for Salaried Employees (AY 2026-27)",
    metaTitle: "How to File ITR Online: Steps for Salaried (AY 2026-27)",
    excerpt:
      "File your ITR online: log in, pick ITR-1 or ITR-2, check the pre-filled data, pay any tax and e-verify. Belated returns close 31 December 2026.",
    category: "Tax",
    readMinutes: 7,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to file itr online",
      "itr filing for salaried employees",
      "income tax return filing steps",
      "e-filing portal itr",
      "itr 1 filing guide",
    ],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `To file your ITR online, log in at incometax.gov.in, go to **e-File → Income Tax Returns → File Income Tax Return**, choose the assessment year and form, check the pre-filled salary and TDS, pay any tax due, submit, and e-verify within 30 days. For AY 2026-27 the 31 July date has passed, so salaried people can now file only a belated return, by **31 December 2026**.

## Which dates apply to salaried taxpayers now?

AY 2026-27 covers income earned in FY 2025-26 (1 April 2025 to 31 March 2026).

| Return | Last date | Cost of being late |
|---|---|---|
| Original ITR-1 or ITR-2 | 31 July 2026 (passed) | None if filed on time |
| Belated return | 31 December 2026 | Late fee of ₹1,000 if total income is up to ₹5 lakh, otherwise ₹5,000, plus interest on unpaid tax |
| Revised return | 31 March 2027 | After 31 December 2026, a fee of ₹1,000 (income up to ₹5 lakh) or ₹5,000 |

A belated return from a salaried person is taxed under the **new regime**. The old regime, with HRA and 80C, can be chosen only in a return filed by the due date. See [how to file a belated return](/blog/how-to-file-belated-return) for the late-filing details.

## Do you have to file an ITR?

You must file for FY 2025-26 if your total income before deductions is above ₹4 lakh under the new regime. Under the old regime the limit is ₹2.5 lakh (₹3 lakh from age 60, ₹5 lakh from age 80). Zero tax because of the section 87A rebate does not remove the duty to file.

Filing is also how you get back extra TDS. To carry forward capital losses, you need to file by the due date.

## ITR-1 or ITR-2: which form should a salaried person use?

| Your situation | Form |
|---|---|
| Resident, total income up to ₹50 lakh, from salary, up to two house properties, and interest | ITR-1 |
| The same, plus listed shares or equity funds with long-term gains up to ₹1.25 lakh and no losses to carry forward | ITR-1 |
| Any short-term capital gain, or long-term gains above ₹1.25 lakh | ITR-2 |
| More than two house properties, foreign assets, unlisted shares, or a company directorship | ITR-2 |
| Total income above ₹50 lakh, or an NRI | ITR-2 |
| Freelance or business income along with salary | ITR-3 or ITR-4 |

Our guide on [which ITR form to file](/blog/which-itr-form-should-i-file) covers the less common cases.

## What to keep ready before you log in

- PAN and Aadhaar, linked to each other, and the mobile number registered with Aadhaar
- Form 16 from every employer you had during the year
- Form 26AS and the Annual Information Statement (AIS), both available on the portal
- Interest certificates or bank statements
- Capital gains statement from your broker or fund registrar
- A bank account that is validated on the portal, for the refund

Do not attach any of these to the return. Keep them in case the department asks.

## How to file ITR online, step by step

1. Go to **incometax.gov.in** and log in with your PAN as the user ID.
2. Open **e-File → Income Tax Returns → File Income Tax Return**.
3. Select **Assessment Year 2026-27** and the **Online** mode, then continue.
4. Choose **Start New Filing**, select **Individual**, and pick ITR-1 or ITR-2.
5. Give the reason for filing, such as income above the exemption limit.
6. Open **Personal Information**. Check your name, address, bank account and filing section. A return filed now goes under the belated return section. The question on opting out of the new tax regime is also here.
7. Open **Gross Total Income**. Match the pre-filled salary with Form 16, and add interest or rent that is missing.
8. Open **Total Deductions**. Under the new regime most rows are not available; employer NPS is the common exception.
9. Open **Tax Paid**. Match TDS with Form 26AS.
10. Open **Total Tax Liability** and confirm the calculation, including the late fee.
11. If tax is payable, use **Pay Now**. The portal takes you to e-Pay Tax and back.
12. Preview the return, accept the declaration, validate it and submit.
13. Choose **e-Verify Now** and finish with an Aadhaar OTP, net banking, or a bank or demat account code.

## How do you e-verify the return?

An ITR counts as filed only after verification, and you have **30 days** from submission. Aadhaar OTP is usually the quickest route. You can instead sign the ITR-V and post it to the Centralized Processing Centre, Bengaluru, within the 30 days. If you verify late, the verification date can be treated as the filing date, which would push a return past 31 December. More detail: [how to e-verify your ITR](/blog/how-to-e-verify-itr).

## Mistakes that lead to a notice or a delayed refund

- **Leaving out interest.** Savings and FD interest appears in the AIS, even where no TDS was deducted.
- **Reporting only one Form 16** after changing jobs. Both employers may have applied the standard deduction and the lower slabs, which leaves tax to pay.
- **Ignoring a mismatch** between Form 16, Form 26AS and AIS. Ask the employer or bank to correct its TDS return, and read [AIS vs Form 26AS mismatch](/blog/ais-vs-form-26as-mismatch).
- **Using ITR-1 with a short-term capital gain.** The return can be treated as defective.
- **Giving a bank account that is not validated.** The refund fails and has to be reissued.

Check your figures with the [income tax calculator](/calculators/income-tax) before you submit, and track the money through [income tax refund status](/blog/income-tax-refund-status).`,
    faq: [
      {
        q: "Can I file ITR without Form 16?",
        a: "Yes. Use your payslips for salary details and Form 26AS or AIS for the TDS deducted. The salary you report should match what the employer has reported to the department.",
      },
      {
        q: "What happens if I miss 31 December 2026 as well?",
        a: "You can no longer file a belated return for AY 2026-27. The remaining route is an updated return (ITR-U), which carries additional tax and cannot be used to claim or increase a refund.",
      },
      {
        q: "Can I correct a mistake after filing?",
        a: "Yes. File a revised return by 31 March 2027. There is no revision fee up to 31 December 2026; after that the fee is ₹1,000 or ₹5,000 depending on income.",
      },
    ],
    keyTakeaways: [
      "For AY 2026-27, a salaried person who missed 31 July can file a belated return until 31 December 2026.",
      "A belated return from a salaried person is taxed under the new regime.",
      "The late fee is ₹1,000 if total income is up to ₹5 lakh, and ₹5,000 above that.",
      "A return is complete only after e-verification, within 30 days of submission.",
    ],
  },
  {
    slug: "how-to-start-sip-mutual-funds",
    title: "How to Start a SIP in Mutual Funds: 7 Steps for Beginners",
    metaTitle: "How to Start a SIP Online in 2026: 7 Steps for Beginners",
    excerpt:
      "Start a mutual fund SIP in seven steps: check KYC, set a goal, pick a fund type, choose direct or regular, set the amount and date, and approve auto-debit.",
    category: "Investing",
    readMinutes: 7,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to start sip",
      "sip for beginners",
      "mutual fund sip guide",
      "start sip online",
      "sip investment steps",
    ],
    art: { variant: "plant", palette: "brass" },
    bodyMarkdown: `To start a SIP, check that your KYC status is valid, set a goal, choose a fund type that suits its time frame, open an account with a fund house or investment platform, set the monthly amount and date, and approve a bank mandate. Many funds accept ₹100 to ₹500 a month. The setup is online and needs PAN, Aadhaar and a bank account in your name.

## What is a SIP?

A systematic investment plan (SIP) buys units of a mutual fund for a fixed rupee amount on a fixed date. When the unit price (NAV) is low you get more units, and when it is high you get fewer. A SIP is a way of paying into a fund, not a separate product, and it does not remove the risk of loss.

## How to start a SIP, step by step

1. **Check your KYC.** Look up your PAN on a KYC registration agency site such as CVL KRA. *Validated* means you can invest with any fund house. *Registered* means a new fund house may ask for KYC again. *On hold* means something, such as your email or the PAN-Aadhaar link, must be fixed first.
2. **Fix the goal and the date.** Write down what the money is for and when you need it.
3. **Pick the fund type that matches the date.** The table below is a starting point.
4. **Choose direct or regular.** A direct plan has a lower expense ratio because no distributor commission is paid. A regular plan costs more and comes through a distributor.
5. **Open an account.** You can use the fund house's own site or app, MF Central, a registrar's app, or a SEBI-registered broker or platform.
6. **Set the amount, date and duration.** A date two or three days after payday lowers the chance of a failed debit.
7. **Approve the mandate.** Authorise UPI AutoPay or an e-mandate through net banking or debit card. The first instalment may be taken at once and the next on the date you chose.

New investors can read more about fund types and charges in our [mutual funds guide for beginners](/blog/mutual-funds-beginners-india).

## Which type of fund suits which goal?

| When you need the money | Fund types usually considered | Main risk |
|---|---|---|
| Under 1 year | Liquid or money market fund | Low, but returns are not guaranteed |
| 1 to 3 years | Short-duration debt fund | Interest rate and credit risk |
| 3 to 5 years | Hybrid fund | Part of the money is in shares |
| Over 5 years | Index or diversified equity fund | Value can fall sharply for a year or more |

When comparing two funds of the same type, look at the expense ratio, how closely an index fund follows its index, the length of the record and the riskometer level. Last year's return is a weak guide to the next year.

## How much can a SIP grow to?

A SIP of ₹5,000 a month would grow to about ₹11.6 lakh in 10 years and ₹50 lakh in 20 years at an assumed 12% a year. At 10% the same SIP gives ₹10.3 lakh and ₹38.3 lakh.

| Period | You invest | Value at 10% | Value at 12% |
|---|---|---|---|
| 5 years | ₹3 lakh | ₹3.90 lakh | ₹4.12 lakh |
| 10 years | ₹6 lakh | ₹10.33 lakh | ₹11.62 lakh |
| 15 years | ₹9 lakh | ₹20.90 lakh | ₹25.23 lakh |
| 20 years | ₹12 lakh | ₹38.28 lakh | ₹49.96 lakh |

These figures assume a constant rate and no tax. Real returns vary every year. Try your own numbers in the [SIP calculator](/calculators/sip).

## Does increasing the SIP every year help?

Yes, mainly because you invest more. A ₹5,000 SIP raised by 10% every year for 20 years puts in ₹34.4 lakh and reaches about ₹99.4 lakh at 12%. The flat ₹5,000 SIP puts in ₹12 lakh and reaches about ₹50 lakh. The [step-up SIP calculator](/calculators/step-up-sip) shows the effect of other rates.

## How are SIP returns taxed?

Each SIP instalment is a separate purchase with its own holding period.

- **Equity funds held over 12 months:** gains above ₹1.25 lakh in a financial year are taxed at 12.5%.
- **Equity funds held 12 months or less:** gains are taxed at 20%.
- **Debt funds bought on or after 1 April 2023:** gains are added to income and taxed at your slab rate, whatever the holding period.

An ELSS tax-saving SIP gives an 80C deduction only under the old regime, and each instalment is locked for three years.

## What if you miss, pause or stop a SIP?

A missed SIP instalment does not cancel your units, and the fund house does not charge a penalty. Your bank may charge for the failed debit, and the SIP can be cancelled after several failures in a row. Most platforms let you pause or stop a SIP online. Stopping the SIP leaves the units invested; selling them is a separate request, and an exit load may apply.

For a one-time amount, compare [SIP and lump sum](/blog/sip-vs-lumpsum). If you have no cash buffer yet, build an [emergency fund](/blog/how-to-build-emergency-fund) first, so that you are not forced to sell when the market is down.`,
    faq: [
      {
        q: "Which SIP date is best?",
        a: "No date has a reliable advantage. Choose one just after your salary is credited so the debit does not fail.",
      },
      {
        q: "Can I start a SIP without a demat account?",
        a: "Yes. Mutual fund units can be held in a folio with the fund house. You need a demat account only if you want the units held there, or if you buy exchange-traded funds.",
      },
      {
        q: "Do I have to redo my KYC because of the December 2026 SEBI changes?",
        a: "No. Existing investors do not start again under the framework in force from 24 December 2026, but fields that are not validated can delay a new investment. Check your status before you begin.",
      },
    ],
    keyTakeaways: [
      "A SIP needs valid KYC, a chosen fund, a monthly date and an approved bank mandate.",
      "₹5,000 a month grows to about ₹11.6 lakh in 10 years at an assumed 12% a year; returns are not guaranteed.",
      "Direct plans have a lower expense ratio than regular plans of the same fund.",
      "Equity fund gains above ₹1.25 lakh a year are taxed at 12.5% after 12 months.",
    ],
  },
  {
    slug: "how-to-claim-hra-exemption",
    title: "How to Claim HRA Exemption in 2026-27: Form 124, Documents and Steps",
    metaTitle: "How to Claim HRA Exemption 2026-27: Form 124 and Proofs",
    excerpt:
      "Claim HRA exemption by choosing the old regime and giving your employer Form 124 with rent receipts and the landlord's PAN. See the new 50% cities too.",
    category: "Tax",
    readMinutes: 7,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to claim hra exemption",
      "hra calculation formula",
      "hra exemption rules",
      "hra tax benefit",
      "rent receipt for hra",
    ],
    art: { variant: "shield", palette: "berry" },
    bodyMarkdown: `To claim HRA exemption in FY 2026-27, tell your employer you want the **old tax regime**, submit **Form 124** (it replaced Form 12BB) with your rent details, and keep rent receipts, the rent agreement and payment proof. The landlord's PAN is needed when rent is above ₹1 lakh a year. If you miss the employer's deadline, you can still claim the exemption in a return filed by the due date.

## Who can claim HRA exemption?

House rent allowance (HRA) exemption is available to a salaried person who meets all of these conditions:

- HRA is part of the salary
- You live in a rented house and actually pay the rent
- You do not own that house
- You are taxed under the old regime

The new regime does not allow HRA exemption. If you have not compared the two, use the [old vs new break-even table](/tax-regime-break-even) before you collect documents.

## How is HRA exemption calculated?

HRA exemption is the **lowest** of these three amounts:

1. HRA actually received
2. Rent paid minus 10% of salary
3. 50% of salary if the rented house is in a listed city, or 40% elsewhere

Salary here means basic pay, dearness allowance that counts for retirement benefits, and commission fixed as a percentage of turnover.

## Which cities get the 50% limit now?

From FY 2026-27, eight cities qualify for the 50% limit under rule 279 of the Income-tax Rules, 2026: **Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad**. The city of the rented house decides the limit, not the office location.

For FY 2025-26 and earlier, only Delhi, Mumbai, Kolkata and Chennai had the 50% limit. Use the old list for a return for AY 2026-27.

## HRA exemption examples

**When rent decides the result.** A Pune employee has basic pay of ₹50,000, HRA of ₹20,000 and rent of ₹18,000 a month.

| Test (yearly) | Amount |
|---|---|
| HRA received | ₹2,40,000 |
| Rent minus 10% of salary (₹2,16,000 − ₹60,000) | ₹1,56,000 |
| 50% of salary | ₹3,00,000 |
| **Exempt HRA (lowest)** | **₹1,56,000** |

The remaining ₹84,000 of HRA is taxable.

**When the new city list decides the result.** A Bengaluru employee has basic pay of ₹40,000, HRA of ₹20,000 and rent of ₹26,000 a month. The rent test gives ₹2,64,000 and HRA received is ₹2,40,000. At 40% the salary limit was ₹1,92,000; at 50% it is ₹2,40,000. The exemption rises from ₹1,92,000 to **₹2,40,000**.

Run your own numbers in the [HRA calculator](/calculators/hra).

## How to claim HRA through your employer

1. **Choose the old regime** in the payroll portal at the start of the financial year. Without this, the employer deducts tax under the new regime.
2. **Fill Form 124.** Give the landlord's name, address and PAN where required, the rent paid, and your relationship with the landlord.
3. **Collect rent receipts** showing the period, amount, address and landlord's signature.
4. **Attach the rent agreement** and, ideally, bank or UPI proof of payment.
5. **Submit before the payroll cut-off**, which each employer sets, often in the last quarter of the year.
6. **Check your TDS certificate** after the year ends to see that the exempt allowance is shown.

## How to claim HRA if your employer did not allow it

You can claim HRA exemption yourself in the income tax return. In the salary section, enter the exempt HRA under allowances exempt from tax, and keep the proofs. The return must be filed by the due date with the old regime selected; a belated return from a salaried person cannot use the old regime. The steps are in [how to file ITR online](/blog/how-to-file-itr-online-salaried).

## Can you pay rent to your parents and claim HRA?

Yes, if a parent owns the house, you really pay the rent, and the parent reports it as income. Pay by bank transfer and sign a simple agreement. Form 124 asks you to disclose the relationship, so the claim is visible to the department. A claim without real payment can be rejected, with a penalty of 50% of the tax for under-reported income or 200% for misreporting.

## Can you claim HRA and home loan benefits together?

Yes, under the old regime, when both claims are genuine. The common case is a house you own in one city and a rented house in the city where you work. If both are in the same city, be ready to explain why you do not live in your own house, for example because of distance from work or because it is let out. See [home loan tax benefit](/blog/home-loan-tax-benefit).

## Common reasons an HRA claim is rejected

- The landlord's PAN is missing when rent is above ₹1 lakh a year
- Rent receipts do not match bank transfers
- Rent is claimed for months when no rent was paid
- The new regime was selected in payroll or in the return

Rent above ₹50,000 a month also brings a separate duty: the tenant must [deduct 2% TDS](https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tds-on-rent) from it.`,
    faq: [
      {
        q: "What if my landlord refuses to give a PAN?",
        a: "Your employer can refuse the exemption when yearly rent is above ₹1 lakh and no PAN is given. If the landlord does not have a PAN, ask payroll which signed declaration it accepts, and keep proof of payment.",
      },
      {
        q: "Can I claim rent if my salary has no HRA?",
        a: "Under the old regime there is a separate rent deduction, known as section 80GG in the 1961 Act. It is limited to the lowest of ₹5,000 a month, 25% of adjusted total income, and rent minus 10% of that income.",
      },
      {
        q: "Do I need rent receipts for every month?",
        a: "Many employers accept one receipt per quarter. Follow your payroll policy, and keep payment records for all months.",
      },
    ],
    keyTakeaways: [
      "HRA exemption is available only in the old tax regime.",
      "Form 124 replaced Form 12BB for claims to the employer from FY 2026-27.",
      "Eight cities now have the 50% limit: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad.",
      "The landlord's PAN is needed when rent is above ₹1 lakh a year.",
    ],
  },
  {
    slug: "how-to-open-ppf-account-online",
    title: "How to Open a PPF Account Online: Bank and Post Office Steps",
    metaTitle: "How to Open a PPF Account Online: SBI, Banks, Post Office",
    excerpt:
      "Open a PPF account online through your bank app or India Post net banking. See the steps, documents, ₹500 minimum, 7.1% rate and withdrawal rules.",
    category: "Savings",
    readMinutes: 7,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to open ppf account",
      "ppf account online",
      "ppf account opening process",
      "ppf in sbi online",
      "ppf post office",
    ],
    art: { variant: "piggy", palette: "forest" },
    bodyMarkdown: `You can open a PPF account online through a bank where you already have a KYC-complete savings account, or through India Post internet banking. Log in, choose the PPF option, confirm your details, add a nominee and deposit at least **₹500**. PPF pays **7.1%** a year for October to December 2026, the limit is ₹1.5 lakh a year, and the account runs for 15 years.

## Who can open a PPF account?

A resident individual can open one PPF account in their own name. A parent or guardian can also open one for a minor child, but the ₹1.5 lakh yearly limit covers your own account and the child's account together. Joint accounts are not allowed, and NRIs cannot open a new account.

## What you need to open a PPF account online

- PAN and Aadhaar, with Aadhaar linked to your mobile number for the OTP
- A savings account with net banking or app access at the same bank or post office
- The nominee's name, date of birth and relationship
- At least ₹500 for the first deposit

## How to open a PPF account with a bank

Menu names differ between banks and change with app updates, but the order is much the same.

1. Log in to the bank's app or net banking.
2. Find **PPF** under investments, deposits or government schemes. In SBI's YONO app, look for **Open PPF account** in the investments section.
3. Confirm the pre-filled name, PAN, Aadhaar and address.
4. Choose the branch that will hold the account, if asked.
5. Add the nominee and their share.
6. Enter the first deposit and select the savings account to debit.
7. Accept the declaration that you have no other PPF account, and confirm with the OTP.
8. Save the PPF account number, and set up a standing instruction if you want regular deposits.

Some banks also ask for a signed form or KYC papers at a branch. Check the confirmation message for any such step and its deadline.

## How to open a post office PPF account online

India Post lets internet banking users open a PPF account online. You need a post office savings account with internet banking active, which is first registered at your home branch.

1. Log in at **ebanking.indiapost.gov.in**.
2. Open **General Services → Service Requests → New Requests**.
3. Select the request to open a PPF account.
4. Enter the deposit amount and the savings account to debit, then submit.

The account opens in your name, with the same nominee as the linked savings account. Without internet banking, visit the post office with **Form 1**, KYC documents and the first deposit.

## PPF deposit rules and the 5th of the month

- Minimum ₹500 and maximum ₹1.5 lakh in a financial year
- Deposits in multiples of ₹50, as one amount or in instalments
- Interest is worked out each month on the lowest balance between the 5th and the last day, and credited at the end of the year

A deposit made by the 5th therefore earns interest for that month. One deposit of ₹1.5 lakh by 5 April earns a full year's interest.

## How much will a PPF account grow to?

₹1.5 lakh deposited at the start of every year for 15 years grows to about **₹40.68 lakh** at 7.1%, of which ₹22.5 lakh is your deposit. ₹12,000 a year grows to about ₹3.25 lakh. The government reviews the rate every quarter, so the final figure can change. The [PPF calculator](/calculators/ppf) works out other amounts.

## When can you take money out of a PPF account?

| Need | When it is allowed | Limit or cost |
|---|---|---|
| Loan (Form 2) | After one year and before five years from the end of the opening year | 25% of the balance two years earlier; 1% interest if repaid within 36 months, 6% after |
| Partial withdrawal (Form 2) | After five years from the end of the opening year, once a year | 50% of the balance at the end of the fourth preceding year or the preceding year, whichever is lower |
| Early closure (Form 5) | After five years, for serious illness, higher education or a change in residency | Interest is cut by 1 percentage point |
| Closure at maturity (Form 3) | 15 years after the end of the opening year | Full balance |
| Extension with deposits (Form 4) | Within one year of maturity, in blocks of five years | Up to 60% of the balance at the start of the block can be withdrawn |

## Is PPF tax-free?

PPF interest and the maturity amount are tax-free under both tax regimes. The deduction for deposits, up to ₹1.5 lakh within the 80C limit, is available only under the old regime. For other options, compare [PPF, FD and NPS](/blog/ppf-vs-fd-vs-nps) or [PPF and ELSS](/blog/ppf-vs-elss-tax-saving).`,
    faq: [
      {
        q: "What happens if I miss the ₹500 minimum in a year?",
        a: "The account becomes discontinued. You can revive it before maturity by paying a ₹50 fee and ₹500 for each missed year. Until then you cannot take a loan or a partial withdrawal, though the balance keeps earning interest.",
      },
      {
        q: "Can I move a PPF account from the post office to a bank?",
        a: "Yes. Ask the current office for a transfer to the bank branch you name. It is treated as the same account, so the 15-year period continues.",
      },
      {
        q: "Can I open a second PPF account in another bank?",
        a: "No. One person can hold only one PPF account in their own name across all banks and post offices.",
      },
    ],
    keyTakeaways: [
      "You can open a PPF account through your bank's app or net banking, or through India Post internet banking.",
      "PPF pays 7.1% a year for October to December 2026.",
      "Deposits can be ₹500 to ₹1.5 lakh in a financial year.",
      "₹1.5 lakh a year for 15 years grows to about ₹40.68 lakh at 7.1%.",
    ],
  },
  {
    slug: "how-to-calculate-income-tax-salary",
    title: "How to Calculate Income Tax on Salary: FY 2026-27 Examples",
    metaTitle: "How to Calculate Income Tax on Salary (FY 2026-27)",
    excerpt:
      "Calculate income tax on salary in five steps, with worked examples for ₹8, ₹12, ₹13 and ₹18 lakh in FY 2026-27 under the new and old tax regimes.",
    category: "Tax",
    readMinutes: 7,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to calculate income tax on salary",
      "salary income tax calculation",
      "income tax examples",
      "tax on 12 lakh salary",
      "tax calculation old vs new regime",
    ],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown: `To calculate income tax on salary, start with gross salary, subtract exempt allowances and the standard deduction, apply the slab rates, reduce the tax by the section 87A rebate if you qualify, and add 4% cess. In FY 2026-27 the new regime gives **zero tax on salary up to ₹12.75 lakh**. On a salary of ₹18 lakh, new-regime tax is ₹1,50,800.

## The five steps

1. **Find gross salary.** Take CTC and remove the employer's PF contribution and gratuity, which are not paid to you as monthly salary.
2. **Subtract the standard deduction:** ₹75,000 in the new regime or ₹50,000 in the old regime.
3. **Subtract what the regime allows.** The old regime allows HRA, 80C, 80D and home loan interest. The new regime allows very little, mainly the employer's NPS contribution.
4. **Apply the slab rates,** then the section 87A rebate.
5. **Add 4% health and education cess.** A surcharge applies only when total income is above ₹50 lakh.

## Income tax slabs for FY 2026-27

| New regime: taxable income | Rate | Old regime: taxable income | Rate |
|---|---|---|---|
| Up to ₹4 lakh | Nil | Up to ₹2.5 lakh | Nil |
| ₹4 to 8 lakh | 5% | ₹2.5 to 5 lakh | 5% |
| ₹8 to 12 lakh | 10% | ₹5 to 10 lakh | 20% |
| ₹12 to 16 lakh | 15% | Above ₹10 lakh | 30% |
| ₹16 to 20 lakh | 20% | – | – |
| ₹20 to 24 lakh | 25% | – | – |
| Above ₹24 lakh | 30% | – | – |

The old-regime slabs shown are for people below 60. The section 87A rebate (section 156 in the Income-tax Act, 2025) makes tax nil up to ₹12 lakh of taxable income in the new regime and ₹5 lakh in the old regime.

## Example 1: tax on ₹18 lakh salary in the new regime

| Step | Amount |
|---|---|
| Gross salary | ₹18,00,000 |
| Less standard deduction | ₹75,000 |
| Taxable income | ₹17,25,000 |
| 5% on ₹4 to 8 lakh | ₹20,000 |
| 10% on ₹8 to 12 lakh | ₹40,000 |
| 15% on ₹12 to 16 lakh | ₹60,000 |
| 20% on the last ₹1,25,000 | ₹25,000 |
| Tax before cess | ₹1,45,000 |
| 4% cess | ₹5,800 |
| **Total tax** | **₹1,50,800** |

## Example 2: the same ₹18 lakh salary in the old regime

This person claims ₹1.5 lakh under 80C, ₹25,000 of health insurance premium and ₹2 lakh of home loan interest.

| Step | Amount |
|---|---|
| Gross salary | ₹18,00,000 |
| Less standard deduction | ₹50,000 |
| Less deductions | ₹3,75,000 |
| Taxable income | ₹13,75,000 |
| 5% on ₹2.5 to 5 lakh | ₹12,500 |
| 20% on ₹5 to 10 lakh | ₹1,00,000 |
| 30% on the last ₹3,75,000 | ₹1,12,500 |
| Tax before cess | ₹2,25,000 |
| 4% cess | ₹9,000 |
| **Total tax** | **₹2,34,000** |

The new regime is cheaper by ₹83,200. At ₹18 lakh the old regime wins only when deductions, apart from the standard deduction, are above ₹6.42 lakh. The [regime break-even table](/tax-regime-break-even) lists other salaries.

## Tax on ₹8, ₹12, ₹13, ₹15 and ₹18 lakh salary

| Gross salary | New regime tax | Old regime tax with only ₹1.5 lakh of 80C |
|---|---|---|
| ₹8 lakh | Nil | ₹33,800 |
| ₹12 lakh | Nil | ₹1,17,000 |
| ₹13 lakh | ₹26,000 | ₹1,48,200 |
| ₹15 lakh | ₹97,500 | ₹2,10,600 |
| ₹18 lakh | ₹1,50,800 | ₹3,04,200 |

## Why is tax on ₹13 lakh only ₹26,000?

Marginal relief limits the tax just above the ₹12 lakh rebate line. On a salary of ₹13 lakh, taxable income is ₹12.25 lakh and normal slab tax is ₹63,750. Marginal relief caps it at the ₹25,000 earned above ₹12 lakh, and cess takes it to ₹26,000. The relief ends at taxable income of about ₹12.71 lakh, which is a salary of about ₹13.46 lakh.

## Which parts of CTC are taxable?

| Part of CTC | New regime | Old regime |
|---|---|---|
| Basic, bonus, special allowance | Taxable | Taxable |
| HRA | Taxable | Partly exempt if you pay rent |
| Employer PF, up to 12% of basic | Not taxed | Not taxed |
| Employer NPS | Deductible up to 14% of basic | Deductible up to 10% (14% for government staff) |
| Your own PF contribution | No deduction | Counts under 80C |

Employer contributions to PF, NPS and superannuation above ₹7.5 lakh a year in total are taxable.

If your PF is paid only up to the wage ceiling, your own share rose from ₹1,800 to ₹3,000 a month when the ceiling moved from ₹15,000 to ₹25,000 on 17 September 2026. That lowers take-home pay but does not change new-regime tax.

## How is the monthly TDS decided?

Your employer estimates tax for the whole year, subtracts what has been deducted, and spreads the balance over the remaining months. That is why TDS often jumps from January to March when investment proofs are missing or a bonus is paid. For a ₹18 lakh salary in the new regime, the average is about ₹12,567 a month.

To get your own figure, use the [income tax calculator](/calculators/income-tax). For the amount that reaches your bank, use the [take-home salary calculator](/calculators/take-home-salary) or read [CTC vs in-hand salary](/blog/ctc-vs-in-hand-salary).`,
    faq: [
      {
        q: "Is income tax calculated on CTC or gross salary?",
        a: "On taxable salary, which is lower than CTC. Employer PF within the limit and the gratuity provision are part of CTC but are not taxed as monthly salary.",
      },
      {
        q: "How is tax calculated if I changed jobs during the year?",
        a: "Add the salary from both employers and apply the standard deduction and slabs once. Tell the new employer about the earlier salary so that enough TDS is deducted.",
      },
      {
        q: "Is a bonus taxed at a higher rate?",
        a: "No. A bonus is added to your yearly salary and taxed at the same slab rates. TDS may look high in the bonus month because the extra tax is recovered at once.",
      },
    ],
    keyTakeaways: [
      "In FY 2026-27, salary up to ₹12.75 lakh has zero tax in the new regime.",
      "New-regime tax on ₹18 lakh salary is ₹1,50,800, including cess.",
      "New-regime tax on ₹13 lakh salary is ₹26,000 because of marginal relief.",
      "The standard deduction is ₹75,000 in the new regime and ₹50,000 in the old regime.",
    ],
  },
  {
    slug: "how-to-link-aadhaar-pan-card",
    title: "How to Link Aadhaar with PAN Online: Fee Payment and Steps",
    metaTitle: "How to Link Aadhaar with PAN Online: ₹1,000 Fee Steps",
    excerpt:
      "Link Aadhaar with PAN in two parts: pay the ₹1,000 late fee through e-Pay Tax, then submit the request on the tax portal. Steps, errors and status.",
    category: "Tax",
    readMinutes: 6,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to link aadhaar with pan",
      "aadhaar pan linking online",
      "link pan aadhaar status",
      "aadhaar pan penalty",
      "pan card aadhaar link",
    ],
    art: { variant: "nodes", palette: "forest" },
    bodyMarkdown: `To link Aadhaar with PAN, first pay the **₹1,000 late fee** through e-Pay Tax on incometax.gov.in, then submit the request through **Link Aadhaar** in Quick Links and confirm it with an OTP. You do not need to log in. If you have already paid but the portal cannot find the payment, wait 4 to 5 working days and submit again.

## Do you need to link Aadhaar with PAN?

Linking is compulsory for a person who holds a PAN allotted on or before 1 July 2017 and is eligible for Aadhaar. New PAN applicants are linked during the application. People who got a PAN by using an Aadhaar enrolment ID had to give the actual Aadhaar number by 31 December 2025.

These groups are exempt, according to the e-filing portal:

- Residents of Assam, Meghalaya, and Jammu and Kashmir
- Non-residents under the Income-tax Act
- People aged 80 or above at any time in the previous year
- People who are not citizens of India

## Check the status first

1. Open **incometax.gov.in**.
2. Under Quick Links, choose **Link Aadhaar Status**.
3. Enter your PAN and Aadhaar number and select **View Link Aadhaar Status**.

If the page says the PAN is already linked, there is nothing more to do and no fee to pay.

## Part 1: pay the ₹1,000 fee

1. On the home page, choose **Link Aadhaar** under Quick Links.
2. Enter PAN and Aadhaar, and select **Validate**.
3. Select **Continue to Pay Through e-Pay Tax**.
4. Choose the **Income-tax Act, 2025** and continue.
5. Enter and confirm your PAN, add a mobile number and verify the OTP.
6. On the **Income Tax** tile, select **Proceed**.
7. Choose the current **Tax Year**, the payment type **Other Receipts (500)**, and the sub-type **Fee for delay in linking PAN with Aadhaar**.
8. Check the pre-filled amount, continue, and pay by net banking, card, UPI or another listed method.
9. Save the challan.

Older guides, and some older help pages, tell you to pick an assessment year here. The current portal manual uses the tax year.

## Part 2: submit the linking request

1. Go back to **Link Aadhaar** under Quick Links.
2. Enter PAN and Aadhaar, and select **Validate**. The portal should say that your payment details are verified.
3. Enter your name as on Aadhaar, your mobile number and the other details asked for.
4. Select **Link Aadhaar** and enter the 6-digit OTP.
5. Note the success message and check **Link Aadhaar Status** after a few days.

A PAN that had become inoperative is reported to become active again within 30 days of the request.

## What if the PAN and Aadhaar details do not match?

A difference in name, date of birth or phone number is the usual reason for failure. Correct the record that is wrong: use UIDAI for Aadhaar, or Protean or UTIITSL for PAN. If it still fails, both PAN agencies offer biometric authentication at their centres for a separate charge. Take your PAN, Aadhaar and a copy of the fee challan.

If your PAN is linked to someone else's Aadhaar, only your Jurisdictional Assessing Officer can remove that link. The portal has a **Know Your AO** service to find the officer.

## What happens if PAN is not linked with Aadhaar?

The PAN becomes inoperative. Until it is linked:

- Income tax refunds are not paid, and no interest builds up on them for that period
- TDS and TCS are charged at a higher rate
- Banks, brokers and mutual funds may treat KYC as incomplete

An inoperative PAN does not cancel your duty to file a tax return. For deadlines and the history of the rule, see our [PAN-Aadhaar link guide](/blog/pan-aadhaar-link-guide). Once the PAN is active, you can go back to [filing your ITR online](/blog/how-to-file-itr-online-salaried).`,
    faq: [
      {
        q: "Can I link Aadhaar with PAN by SMS?",
        a: "Do not rely on it if the late fee applies to you. The current portal manual describes only the online route, with the fee paid first through e-Pay Tax.",
      },
      {
        q: "Is the ₹1,000 fee refunded if linking fails?",
        a: "The portal help pages do not describe a refund. Check that your name and date of birth match on both records before you pay.",
      },
      {
        q: "Can I link Aadhaar with PAN without the registered mobile number?",
        a: "You need a working mobile number for the OTP. If your Aadhaar mobile number is out of date, update it at an Aadhaar centre first.",
      },
    ],
    keyTakeaways: [
      "Linking Aadhaar with PAN late costs ₹1,000, paid through e-Pay Tax before the request.",
      "No login is needed; both steps start from Quick Links on incometax.gov.in.",
      "If the payment is not found, wait 4 to 5 working days and submit again.",
      "An unlinked PAN becomes inoperative, which stops refunds and raises TDS.",
    ],
  },
  {
    slug: "how-to-invest-sovereign-gold-bonds",
    title: "How to Buy Sovereign Gold Bonds in 2026: NSE and BSE Steps",
    metaTitle: "How to Buy Sovereign Gold Bonds (SGB) in 2026: NSE, BSE",
    excerpt:
      "No new sovereign gold bonds have been issued since February 2024. See how to buy existing SGBs on NSE or BSE, check the price, and what tax applies.",
    category: "Investing",
    readMinutes: 6,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to invest in sovereign gold bonds",
      "sgb investment guide",
      "sovereign gold bond application",
      "gold bonds india",
      "sgb vs physical gold",
    ],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `You cannot apply for a new sovereign gold bond (SGB) today, because the government has not issued a tranche since **February 2024**. The only way in is to buy an existing SGB on NSE or BSE through a demat account, like a share. Since 1 April 2026, bonds bought this way are **not** tax-free at maturity.

## What is a sovereign gold bond?

A sovereign gold bond is a government security priced in grams of gold. One unit equals one gram. It runs for eight years, pays 2.5% interest a year on the original issue price, and is redeemed in rupees at a price based on the average IBJA price of 999 purity gold. There is no making charge, GST or storage cost.

## How to buy SGBs on NSE or BSE

1. **Use a demat and trading account.** Any SEBI-registered broker with access to NSE or BSE works.
2. **Search for "SGB".** The symbol shows the maturity month and year. SGBFEB32IV, for example, is the 2023-24 Series IV bond that matures in February 2032.
3. **Compare at least three series.** Note the last traded price, daily volume, maturity date and original issue price.
4. **Check the price against gold.** Divide the difference between the bond price and the day's IBJA 999 gold price per gram by the gold price. A plus is a premium and a minus is a discount.
5. **Look at the volume.** Many series trade only a few units a day, so you may not be able to buy or sell when you want.
6. **Place a limit order.** A market order in a thinly traded bond can be filled far from the last price.
7. **Update your bank details.** Interest is paid twice a year to the bank account linked to your demat account.

An individual can acquire up to 4 kg in a financial year, and purchases on the exchange count towards that limit, according to the [RBI FAQ on sovereign gold bonds](https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=109).

## Does the 2.5% interest apply to the price you pay?

No. SGB interest is 2.5% of the **original issue price**. The 2023-24 Series IV bond was issued at ₹6,263 a gram, so it pays about ₹157 a year per unit. If you buy it at ₹15,000, that is a yield of only about 1%. The interest should not be the main reason for paying a premium.

## How are SGBs taxed from 1 April 2026?

| How you got the bond | What happens | Tax on the gain |
|---|---|---|
| Original issue, held to maturity by an individual | Redemption after eight years | Exempt |
| Original issue | Early redemption with RBI | Taxable |
| Bought on the exchange | Held to maturity or redeemed early | Taxable |
| Either | Sold on the exchange | Taxable |

A taxable gain is taxed at 12.5% if you held the bond for more than 12 months, and at your slab rate if you held it for less. The half-yearly interest is always added to your income and taxed at your slab rate.

## When can you exit an SGB?

- **Sell on the exchange** on any trading day, if there is a buyer at your price.
- **Redeem early with RBI** from the fifth year, only on interest payment dates. RBI publishes a calendar of request windows every six months. The current one covers October 2026 to March 2027, and each window opens about a month before the redemption date.
- **Hold to maturity**, when the redemption amount is paid to your bank account.

To redeem early, send the request to your broker, bank or post office inside the window. A late request waits until the next interest date, six months later.

## SGB, gold ETF or physical gold?

| Point | SGB from the exchange | Gold ETF | Coins and jewellery |
|---|---|---|---|
| New supply | None since 2024 | Yes | Yes |
| Income | 2.5% on issue price | None | None |
| Yearly cost | None | Expense ratio | Storage, making charge, 3% GST on purchase |
| Ease of selling | Low in many series | Usually better | Depends on the jeweller |

The full comparison, with costs, is in [SGB vs physical gold vs gold ETF](/blog/sgb-vs-physical-gold-vs-gold-etf). Check today's metal price on the [gold rate page](/gold-rate) before you compare a bond's premium.

## Main risks to know before buying

- The value falls when the gold price falls. The government guarantees payment, not the price.
- You may pay a premium that shrinks before you sell.
- Low trading volume can force you to accept a lower price.`,
    faq: [
      {
        q: "Will the government issue new sovereign gold bonds?",
        a: "No new tranche has been announced. Issues stopped after the 2023-24 Series IV bond in February 2024, so treat any offer of a \"new SGB\" with care and check the RBI website.",
      },
      {
        q: "Do I need a demat account to buy an SGB?",
        a: "Yes, for purchases on NSE or BSE. Only bonds bought at the original issue could be held as a certificate or in RBI's books without a demat account.",
      },
      {
        q: "Is TDS deducted on SGB interest?",
        a: "No TDS is deducted for resident investors, but the interest is taxable and must be shown in your return.",
      },
    ],
    keyTakeaways: [
      "No new sovereign gold bond has been issued since February 2024.",
      "Existing SGBs can be bought on NSE or BSE through a demat account.",
      "Since 1 April 2026, maturity gains are tax-free only for individuals who bought at the original issue and held to maturity.",
      "SGB interest is 2.5% of the original issue price, not of the price you pay.",
    ],
  },
  {
    slug: "how-to-choose-tax-regime",
    title: "How to Choose Between Old and New Tax Regime (FY 2026-27)",
    metaTitle: "How to Choose Old or New Tax Regime: FY 2026-27 Steps",
    excerpt:
      "Choose a tax regime in four steps: add up your old-regime deductions, compare them with the break-even for your salary, and tell your employer.",
    category: "Tax",
    readMinutes: 6,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "old vs new tax regime",
      "which tax regime is better",
      "tax regime comparison",
      "new regime vs old regime calculator",
      "how to choose tax regime",
    ],
    art: { variant: "spark", palette: "berry" },
    bodyMarkdown: `To choose a tax regime, add up the deductions you can really claim in the old regime and compare the total with the break-even for your salary. If your total is lower, the new regime costs less. For FY 2026-27 the break-even is about **₹5.44 lakh at ₹15 lakh salary** and **₹8 lakh from about ₹25 lakh**. Up to ₹12.75 lakh salary, the new regime is tax-free.

## Step 1: check whether you need to compare at all

- **Salary up to ₹12.75 lakh:** new-regime tax is nil, so the old regime can only match it, not beat it.
- **No HRA claim and no home loan:** 80C and health insurance alone rarely reach the break-even above ₹13 lakh.
- **HRA, home loan interest and a full 80C:** compare carefully, because this is where the old regime can win.

## Step 2: add up your old-regime deductions

Count only what you can prove, and leave out the ₹50,000 standard deduction.

| Deduction | Usual limit |
|---|---|
| 80C: PF, PPF, ELSS, life insurance, home loan principal | ₹1,50,000 |
| Extra NPS contribution of your own | ₹50,000 |
| 80D: health insurance | ₹25,000 for your family; up to ₹50,000 if a senior citizen is covered; parents' cover is separate |
| Home loan interest, self-occupied house | ₹2,00,000 |
| HRA exemption | Depends on rent, salary and city; use the [HRA calculator](/calculators/hra) |
| Savings account interest | ₹10,000 (₹50,000 on deposits for senior citizens) |

Employer NPS is available in both regimes, so it does not decide the choice by itself. The limit is 14% of basic pay in the new regime and 10% in the old regime for private-sector staff.

## Step 3: compare with the break-even for your salary

The old regime is cheaper only if your Step 2 total is **above** the figure for your salary.

| Gross salary | New-regime tax | Deductions needed for the old regime to match |
|---|---|---|
| ₹13 lakh | ₹26,000 | ₹6.88 lakh |
| ₹15 lakh | ₹97,500 | ₹5.44 lakh |
| ₹18 lakh | ₹1,50,800 | ₹6.42 lakh |
| ₹20 lakh | ₹1,92,400 | ₹7.09 lakh |
| ₹25 lakh | ₹3,19,800 | ₹8.00 lakh |
| ₹30 lakh | ₹4,75,800 | ₹8.00 lakh |

These figures are for a person below 60 and include 4% cess. More salary levels are in the [tax regime break-even table](/tax-regime-break-even).

## Step 4: tell your employer, then confirm in the return

1. Declare your regime in the payroll portal, usually in April. If you say nothing, the employer uses the new regime.
2. Submit proofs if you picked the old regime.
3. Recheck in January, when your rent, bonus and investments are known.
4. Make the final choice in your income tax return. A salaried person without business income can choose a different regime from the one used for TDS, as long as the return is filed **by the due date**.

## Two worked examples

**₹15 lakh salary, few deductions.** Deductions are ₹1.5 lakh of 80C and ₹25,000 of health insurance, ₹1.75 lakh in all. Old-regime tax is ₹2,02,800 and new-regime tax is ₹97,500. The new regime saves ₹1,05,300.

**₹25 lakh salary, large deductions.** Deductions are ₹1.5 lakh of 80C, ₹50,000 of NPS, ₹25,000 of health insurance, ₹2 lakh of home loan interest and ₹3.6 lakh of HRA exemption, ₹8.85 lakh in all. Old-regime tax is ₹2,93,280 and new-regime tax is ₹3,19,800. The old regime saves ₹26,520.

Put your own figures into the [income tax calculator](/calculators/income-tax) to see both results.

## What you lose and keep in the new regime

The new regime removes the HRA exemption, 80C, 80D, your own NPS deduction, leave travel allowance, and interest on a loan for a self-occupied house. It keeps:

- The ₹75,000 standard deduction
- The employer's NPS contribution, up to 14% of basic pay
- Interest on a loan for a let-out house, limited to the rent you are taxed on
- Tax-free PPF interest and maturity

## Can you switch regimes every year?

A salaried person can choose afresh every year. A person with business or professional income has less freedom: after opting for the old regime, they can move back to the new one, but generally cannot leave it again while they have business income.

Do not buy a policy or lock money away only to reach the break-even. Spending ₹1 lakh to save ₹31,200 of tax makes sense only if you wanted that investment anyway. For a full side-by-side of the rules, see [old vs new tax regime compared](/blog/old-vs-new-tax-regime-comparison).`,
    faq: [
      {
        q: "Which regime applies if I do not choose?",
        a: "The new regime. It is the default for both TDS and the income tax return.",
      },
      {
        q: "Can I choose the old regime in a belated return?",
        a: "Not if you are salaried without business income. The old regime has to be selected in a return filed by the due date.",
      },
      {
        q: "Is the new regime always better for senior citizens?",
        a: "No. A senior citizen has a higher basic exemption and a larger interest deduction in the old regime, so the break-even is different. Compare both with your actual pension, interest and medical insurance.",
      },
    ],
    keyTakeaways: [
      "Salary up to ₹12.75 lakh has no tax in the new regime, so the old regime cannot beat it.",
      "At ₹15 lakh salary, the old regime needs more than ₹5.44 lakh of deductions to win.",
      "From about ₹25 lakh salary, the break-even is ₹8 lakh of deductions.",
      "The old regime can be chosen only in a return filed by the due date, if you are salaried.",
    ],
  },
  {
    slug: "how-to-build-emergency-fund",
    title: "How to Build an Emergency Fund: Amount, Where to Keep It, Plan",
    metaTitle: "How to Build an Emergency Fund: Amount, Place and Plan",
    excerpt:
      "Build an emergency fund of three to six months of essential expenses. Set your target, split it across savings, FD and liquid funds, and get there.",
    category: "Savings",
    readMinutes: 5,
    date: "Sep 5, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to build emergency fund",
      "emergency fund india",
      "emergency fund how much",
      "liquid fund for emergency",
      "emergency savings plan",
    ],
    art: { variant: "shield", palette: "deep" },
    bodyMarkdown: `To build an emergency fund, work out your essential monthly expenses, multiply by three to six, and move a fixed amount into a separate, easy-to-reach account every payday until you get there. A household that needs ₹35,000 a month should aim for **₹1.05 lakh to ₹2.1 lakh**. Start with one month's expenses, because even that covers many common shocks.

## How much emergency fund do you need?

Three to six months of essential expenses is a common rule of thumb, not a fixed law. Go higher if your income is less certain.

| Your situation | Months of expenses to consider |
|---|---|
| Two steady incomes, no loans | 3 to 4 |
| One steady income, with dependants | 6 |
| Freelance, commission or business income | 9 to 12 |
| Close to retirement, or a health condition in the family | 9 to 12 |

Count rent, food, electricity, school fees, EMIs, insurance premiums, medicines and transport. Leave out holidays, eating out and new investments, because you would pause those in an emergency.

## How to build an emergency fund, step by step

1. **Add up three months of bank and card statements** and take the monthly average of essentials.
2. **Set two targets.** The first is one month of essentials. The second is your full target.
3. **Open a separate account** so the money is not spent by accident.
4. **Set an automatic transfer** for the day after your salary arrives.
5. **Add lump sums** such as a bonus, tax refund or gift until the first target is met.
6. **Spread the money** across the places below once you have more than one month saved.
7. **Review it every year** and after a new loan, a child, or a rent increase.

## How long will it take?

The time depends on how much you save each month. This table ignores interest and uses a target of ₹2.1 lakh.

| Monthly saving | First month's ₹35,000 | Full ₹2.1 lakh |
|---|---|---|
| ₹5,000 | 7 months | 42 months |
| ₹10,000 | 4 months | 21 months |
| ₹15,000 | 3 months | 14 months |
| ₹20,000 | 2 months | 11 months |

If the amount feels out of reach, a simple split such as the [50-30-20 budget rule](/blog/50-30-20-budget-rule) shows where to find it. The [goal and emergency fund calculator](/calculators/goal-emergency-fund) works out the monthly amount for your own target.

## Where should you keep an emergency fund?

An emergency fund should be easy to withdraw and should not lose value when markets fall. A split across two or three places works for most people.

| Place | How fast you can use it | What to know |
|---|---|---|
| Savings account | At once | Lowest return; keep about a month of expenses here |
| Sweep-in or short fixed deposit | At once to one day | Higher rate; an early withdrawal may cost a small penalty |
| Liquid mutual fund | Usually the next working day | Returns move with market rates and are not guaranteed |

Bank deposits, including interest, are insured by DICGC up to **₹5 lakh per depositor per bank**. Liquid funds are not insured. Shares, equity funds, gold jewellery, PPF and property are poor choices for this money because the value can drop or the money is locked in.

## When should you use it?

Use the fund for a cost that is **unexpected, necessary and urgent**: job loss, a hospital bill, an urgent house repair or a family emergency. A sale, a holiday or a planned school fee is not an emergency; save for those separately. After using it, restart the monthly transfer before adding to other investments.

## Should you save first or repay loans first?

Keep one month of expenses first, then put extra money into credit card dues and other high-cost loans, because their interest is far above what savings earn. Return to the full emergency fund after that. A home loan does not need to be cleared first.

## Does health insurance replace an emergency fund?

No. Health insurance pays many hospital costs, but it does not replace lost salary, and some bills are paid first and claimed later. Insurance also makes the fund last longer, so treat them as a pair. An employer's policy usually ends with the job, which is when you may need it most.

For a longer discussion of how much to hold and why, read our [emergency fund guide](/blog/emergency-fund-guide).`,
    faq: [
      {
        q: "Can I invest my emergency fund in shares or equity funds?",
        a: "It is risky, because markets can be down at the same time as you lose a job. Keep this money in deposits or liquid funds and invest other savings.",
      },
      {
        q: "Is interest on an emergency fund taxed?",
        a: "Yes. Savings and FD interest is added to your income. The old regime allows a deduction of up to ₹10,000 on savings account interest; the new regime does not. Gains on a liquid fund bought on or after 1 April 2023 are taxed at your slab rate.",
      },
      {
        q: "Is a credit card enough for emergencies?",
        a: "No. A card can pay a bill for a few weeks, but the balance carries very high interest if you cannot repay it by the due date.",
      },
    ],
    keyTakeaways: [
      "Three to six months of essential expenses is a common target; irregular earners may need 9 to 12.",
      "Start with one month of expenses, then build up to the full amount.",
      "Bank deposits are insured up to ₹5 lakh per depositor per bank; liquid funds are not insured.",
      "Keep the money in savings, sweep-in deposits or liquid funds, not in shares.",
    ],
  },
];
