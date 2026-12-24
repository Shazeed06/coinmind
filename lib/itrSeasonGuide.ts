import type { Post } from "./data";

// Post-deadline ITR cluster. The 31 July 2026 due date for AY 2026-27 is the
// trigger: demand for "penalty after 31 July", "belated return" and
// "e-verification" spikes from 1 August, and refund-status queries peak from
// mid-August onward. Published before the deadline so the pages have indexing
// runway before the surge. Targets long-tail, problem-state queries rather than
// head terms, which a new domain cannot win.
export const itrSeasonGuide: Post[] = [
  {
    slug: "penalty-for-filing-itr-after-31-july",
    title: "Is There a Late Fee If You Have No Tax to Pay? ITR Rules",
    metaTitle: "ITR Late Fee When No Tax Is Due: Who Pays and Who Doesn't",
    excerpt:
      "Yes, the late fee applies even with zero tax due if your income is above the exemption limit. See who pays ₹1,000, ₹5,000 or nothing for AY 2026-27.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The late fee can apply even when you owe no tax.",
      "It depends on income before deductions being above the basic exemption limit.",
      "There is no section 234A interest if TDS and advance tax cover all your tax.",
    ],
    faq: [
      { q: "Will I get a notice if I had no tax and did not file?", a: "You can. The department compares AIS and TDS records with returns filed. If your income was above the exemption limit, filing was required even with no tax due." },
    ],
    date: "Jul 24, 2026",
    updated: "Dec 24, 2026",
    keywords: ["late fee if no tax due itr", "234f if tax is zero", "itr late fee for refund", "penalty for filing itr after 31st july", "nil return late fee"],
    art: { variant: "card", palette: "brass" },
    bodyMarkdown:
      `Yes. The late fee for filing after the due date applies even if you owe no tax, as long as your income before deductions is above the basic exemption limit. For FY 2025-26 that limit is ₹4 lakh in the new regime. The fee is ₹1,000 if total income is up to ₹5 lakh and ₹5,000 above that. Below the exemption limit, there is normally no fee.

## Late fee when your tax is zero: common cases

| Your situation for FY 2025-26 | Late fee |
| --- | --- |
| Income of ₹3.5 lakh, filing only to claim back TDS | Nil |
| Income of ₹4.8 lakh, no tax after rebate | ₹1,000 |
| Salary of ₹11 lakh, no tax after rebate | ₹5,000 |
| Salary of ₹20 lakh, employer deducted full TDS | ₹5,000 |
| Income of ₹3 lakh, but you hold foreign assets | Can apply, because you must file |

The rebate that makes income up to ₹12 lakh tax-free reduces your tax, not your income. That is why someone with no tax to pay can still be charged ₹5,000.

## No interest if no tax is unpaid

Interest under section 234A is charged only on tax that remains unpaid after TDS and advance tax. If TDS covered everything, the late fee is the only cost. If some tax is due, see the [full late fee and interest example](/blog/itr-late-filing-penalty-2026).

## If you are owed a refund

You must file by 31 December 2026 to get a refund for FY 2025-26. The late fee is taken out of the refund. For example, a refund of ₹14,000 becomes ₹9,000 after a ₹5,000 fee. An updated return filed after December cannot be used to claim a refund.

## When filing is required even below the limit

You have to file whatever your income is if, during the year, you:

- held foreign assets or could sign on a foreign account,
- deposited more than ₹1 crore in current accounts,
- spent more than ₹2 lakh on foreign travel, or
- paid an electricity bill of more than ₹1 lakh.

## Other things you lose by filing late

You cannot carry forward capital or business losses from the year, and you cannot choose the old tax regime. A house property loss can still be carried forward. If neither matters to you and no tax is due, the late fee is the whole cost.

## What to do now

Check your AIS and Form 26AS, then follow the [steps to file a belated return](/blog/how-to-file-belated-return). E-verify within 30 days, or the return will be treated as filed on the later date. You can confirm that your tax is really nil on the [zero-tax salary calculator](/calculators/zero-tax-salary).`,
  },
  {
    slug: "how-to-e-verify-itr",
    title: "How to E-Verify Your ITR: 6 Methods and the 30-Day Limit",
    metaTitle: "How to E-Verify ITR: 6 Methods and the 30-Day Limit",
    excerpt:
      "E-verify your ITR within 30 days of filing, or the filing date moves to the day you verify. Aadhaar OTP is quickest. See all six methods.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "You have 30 days from submission to e-verify.",
      "Verify later and that date becomes your filing date.",
      "If online methods fail, send a signed ITR-V by Speed Post.",
    ],
    faq: [
      { q: "Do I need to e-verify a revised return as well?", a: "Yes. Every return needs its own verification within 30 days, including belated, revised and updated returns." },
      { q: "Can someone else verify my return?", a: "Yes, an authorised signatory or representative registered on the portal can verify it for you." },
    ],
    date: "Jul 24, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to e verify itr",
      "e verify itr through net banking",
      "e verify itr after 30 days",
      "itr e verification aadhaar otp",
      "evc income tax",
    ],
    art: { variant: "spark", palette: "forest" },
    bodyMarkdown:
      `To e-verify your ITR, log in to incometax.gov.in, open e-File, then Income Tax Returns, then e-Verify Return, and confirm with an Aadhaar OTP. You have 30 days from the date you submit the return. If you verify later than that, the date of verification counts as your filing date, which can turn an on-time return into a late one.

Until you verify, the return is not processed and no refund is paid.

## Six ways to e-verify an ITR

| Method | What you need | Good to know |
| --- | --- | --- |
| Aadhaar OTP | Mobile number registered with Aadhaar | Quickest for most people |
| Net banking | Online banking with a participating bank | Log in to your bank and open the e-filing link |
| Bank account EVC | A bank account validated on the portal | Code comes by SMS and email |
| Demat account EVC | A demat account validated on the portal | Same process as a bank account |
| Bank ATM | Debit card of a participating bank | Only some banks offer it |
| Digital signature (DSC) | A valid certificate | Required for companies and audit cases |

EVC is a 10-character electronic verification code.

## Steps to e-verify with Aadhaar OTP

1. Log in at [incometax.gov.in](https://www.incometax.gov.in/).
2. Go to e-File, then Income Tax Returns, then e-Verify Return.
3. Find the return and select e-Verify.
4. Choose the OTP sent to the mobile number registered with Aadhaar.
5. Enter the six-digit OTP. Save the transaction ID you get.

You can also verify without logging in, using the e-Verify Return link on the home page with your PAN, assessment year and acknowledgement number.

## If the Aadhaar OTP does not arrive

Your mobile number may not be linked to your Aadhaar, or it may have changed. Only an Aadhaar centre can update it. Use net banking or a bank account EVC in the meantime. If the portal says your PAN is inoperative, see our [PAN-Aadhaar link guide](/blog/pan-aadhaar-link-guide).

## Sending a signed ITR-V by post

If no online method works, print the ITR-V, sign it in blue ink and send it by Speed Post to the Centralised Processing Centre, Income Tax Department, Bengaluru 560500. It must be sent within the same 30 days. Keep the postal receipt. Couriers are not accepted.

## If you missed the 30 days

Verify now and submit a condonation request on the portal, under Services, with the reason for the delay. If it is approved, your original filing date is kept. If it is not, the return counts as filed on the day you verified, and the [late fee and interest](/blog/itr-late-filing-penalty-2026) may apply.

For a belated return for FY 2025-26, submit by 31 December 2026 and verify straight away rather than using the 30 days.

## After e-verification

You will get a confirmation by email and SMS, and the status changes to show that the return is verified. Next, see [how long ITR processing takes](/blog/itr-processing-time-status-2026).`,
  },
  {
    slug: "itr-refund-status-meaning",
    title: "ITR Status Meanings: What Each Message on the Portal Says",
    metaTitle: "ITR Status Meaning: Every Portal Message Explained",
    excerpt:
      "What 'processed with no demand no refund', 'refund awaited', 'defective' and other ITR status messages mean, and which ones need you to act.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Four statuses need action: pending e-verification, defective, demand due and refund failed.",
      "\"No demand no refund\" means your figures were accepted.",
      "A refund goes only to a validated account that matches your PAN name.",
    ],
    faq: [
      { q: "What does 'refund adjusted against demand' mean?", a: "The department used your refund to clear tax due from an earlier year. You should first get a notice asking whether you agree, so respond within the time it gives." },
      { q: "Why does my refund show as 'refund not determined'?", a: "It usually means the return has not been fully processed or no refund was found due. Check the intimation once the return is processed." },
    ],
    date: "Jul 24, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "itr refund status under processing means",
      "refund awaited meaning",
      "itr processed no demand no refund",
      "itr refund not received",
      "income tax refund status check",
    ],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown:
      `Most ITR status messages mean you only have to wait. Four need action: pending for e-verification, defective, processed with demand due, and refund failed. "Processed with no demand no refund" means the department agreed with your figures, so you owe nothing and nothing is due to you.

## ITR status messages at a glance

| Status | Meaning | Do you need to act? |
| --- | --- | --- |
| Submitted and pending for e-verification | Filed but not verified | Yes, verify within 30 days |
| Successfully e-verified | Waiting in the queue | No |
| Under processing | Being checked at CPC | No |
| Processed with no demand no refund | Your figures were accepted | No |
| Processed with refund due | A refund was approved | Check your bank account is validated |
| Processed with demand due | More tax is asked for | Yes, read the intimation |
| Defective | The return has an error | Yes, correct it in the time given |
| Refund failed or returned | The bank rejected the payment | Yes, request a reissue |
| Transferred to Assessing Officer | A tax officer is handling it | Respond to any notice |

You will find the status under e-File, then Income Tax Returns, then View Filed Returns on [incometax.gov.in](https://www.incometax.gov.in/).

## Processed with no demand no refund

This is the normal result when TDS and tax payments matched your tax exactly. If you expected a refund, open the intimation under section 143(1). It shows your figures next to the department's. Look for a TDS credit that was not matched, a deduction that was not accepted or income that was added.

The intimation file is password-protected. The password is your PAN in lowercase followed by your date of birth as DDMMYYYY.

## Processed with demand due

The department calculated more tax than you paid. Compare the two columns in the intimation before paying. Common reasons are bank interest you left out, or TDS that your employer or bank has not reported. You can agree and pay, or disagree online with your reason under Pending Actions, Response to Outstanding Demand.

## Defective return under section 139(9)

The return is incomplete or in the wrong form. You normally get 15 days to correct it, and can ask for more time. If you do not respond, it can be treated as if you never filed. Using ITR-1 after selling shares is a frequent cause, so check [which ITR form you need](/blog/which-itr-form-should-i-file).

## Refund awaited, issued or failed

A refund goes only to an account that is validated on the portal and matches your PAN name. If the payment failed or never arrived, follow our guide to [checking and fixing a refund](/blog/income-tax-refund-status).

## Under processing for a long time

There is no fixed time for processing. If months have passed since you verified, check your bank validation and Form 26AS, then raise a grievance. Our guide to [ITR processing time](/blog/itr-processing-time-status-2026) covers the legal limit and what slows a return down.`,
  },
];
