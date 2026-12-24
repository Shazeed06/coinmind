import type { Post } from "./data";

export const cryptoPosts: Post[] = [
  /* ------------------------------------------------------------------ */
  /*  1. What is Cryptocurrency - Beginner's Guide for Indian Investors */
  /* ------------------------------------------------------------------ */
  {
    slug: "what-is-cryptocurrency-beginners-guide-india",
    title: "What is cryptocurrency? A simple guide for beginners in India",
    metaTitle: "What Is Cryptocurrency? Simple Guide for Beginners in India",
    excerpt:
      "Cryptocurrency is digital money recorded on a shared computer ledger. Learn how it works, the risks, and how India taxes it at 30% with 1% TDS.",
    category: "Investing",
    readMinutes: 3,
    date: "Sep 4, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "what is cryptocurrency",
      "cryptocurrency meaning",
      "cryptocurrency for beginners india",
      "how does cryptocurrency work",
      "crypto tax india",
    ],
    art: { variant: "chart", palette: "forest" },
    keyTakeaways: [
      "Cryptocurrency is a digital asset recorded on a blockchain. No bank or government issues it.",
      "It is not legal tender in India, but owning and trading it is not banned.",
      "Profit is taxed at 30% plus cess, and losses cannot be set off.",
    ],
    bodyMarkdown: `Cryptocurrency is a digital asset that people can send to each other online without a bank. A shared record called a blockchain keeps track of who owns what. Bitcoin, launched in 2009, was the first. In India you may own and trade crypto, but it is not legal tender, and any profit is taxed at 30% plus cess.

## How cryptocurrency works

Cryptocurrency works through a blockchain, which is a ledger copied across thousands of computers. When someone sends a coin, the network checks the transfer and adds it to the ledger in a block. Once added, a block is very hard to change.

You control your coins with a private key, a long secret code. Whoever has the key has the coins. If you lose it and have no backup, nobody can restore your access.

## Main types of cryptocurrency

| Type | What it is for | Example |
|---|---|---|
| Payment or store of value | Sending or holding value | Bitcoin |
| Smart contract platform | Running apps on a blockchain | Ethereum |
| Stablecoin | Staying close to the value of a currency such as the US dollar | USDT |
| Meme coin | Mostly speculation | Dogecoin |

These names are examples only. Thousands of coins exist, and many have failed or turned out to be scams.

## Is cryptocurrency the same as the digital rupee?

Cryptocurrency and the digital rupee are different. The digital rupee (e₹) is issued by the Reserve Bank of India and is worth exactly one rupee. A cryptocurrency has no issuer standing behind it, and its price can change every minute.

## What decides the price of a cryptocurrency

The price of a cryptocurrency depends only on what buyers will pay. A share gives you part of a company's profit, and a fixed deposit pays agreed interest. Most coins pay nothing. News, large holders, rules in big countries and general mood can move prices sharply in one day.

## Risks to understand first

- **Price falls:** Bitcoin has dropped by more than half several times.
- **No safety net:** there is no deposit insurance, and no regulator that will return your money.
- **Platform failure:** an exchange can be hacked, freeze withdrawals or close.
- **Fraud:** fake apps, "guaranteed return" groups and fake support calls are common.
- **Lost keys:** a lost private key means lost coins.

Treat any money put into crypto as money you could lose completely.

## How crypto is taxed in India

Crypto is called a virtual digital asset (VDA) in Indian tax law. Three rules matter most:

1. **30% tax on profit,** plus 4% cess, so 31.2% in most cases. Only the purchase cost can be deducted.
2. **No set-off of losses.** A loss on one coin does not reduce the profit on another.
3. **1% TDS on the sale value** above a yearly limit. You claim it back as credit in your return.

For example, a coin bought for ₹60,000 and sold for ₹1,00,000 gives a profit of ₹40,000 and tax of ₹12,480. You can test other figures in the [crypto tax calculator](/calculators/crypto-tax). Our [crypto tax guide](/blog/cryptocurrency-tax-india-2026) explains gifts, airdrops and TDS.

## How people buy cryptocurrency in India

People in India usually buy crypto on an exchange that is registered with the Financial Intelligence Unit (FIU-IND). The exchange checks PAN and identity, and you pay from your own bank account.

Registration covers anti-money-laundering rules. It is not a government approval of the exchange or of any coin. Before you use one, check its registration, fees, withdrawal rules and how it stores coins. Our page on [whether crypto is legal in India](/blog/is-cryptocurrency-legal-india) has more on the rules.

## Crypto and other investments

Crypto is far more volatile than the usual options for savings. See how it compares with [mutual funds](/blog/cryptocurrency-vs-mutual-funds-india) and with [gold](/blog/cryptocurrency-vs-gold-investment-india). An emergency fund and insurance normally come before any high-risk asset.

*This article explains how crypto works. It does not recommend buying any coin or using any exchange.*`,
    faq: [
      {
        q: "Can I buy a part of a Bitcoin?",
        a: "Yes. Bitcoin can be divided into 100 million parts called satoshis, so a purchase can be as small as the exchange allows.",
      },
      {
        q: "Can I pay for things with crypto in India?",
        a: "Crypto is not legal tender, so no shop has to accept it. Paying with it also counts as a transfer, which can trigger the 30% tax.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  2. Cryptocurrency vs Mutual Funds                                 */
  /* ------------------------------------------------------------------ */
  {
    slug: "cryptocurrency-vs-mutual-funds-india",
    title: "Cryptocurrency vs mutual funds: risk, regulation and tax compared",
    metaTitle: "Cryptocurrency vs Mutual Funds in India: Risk and Tax",
    excerpt:
      "Mutual funds are regulated by SEBI and own shares or bonds. Crypto is not. On a ₹50,000 gain, crypto tax is ₹15,600, while equity fund tax can be nil.",
    category: "Investing",
    readMinutes: 3,
    date: "Sep 4, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "cryptocurrency vs mutual funds",
      "crypto vs mutual fund",
      "crypto vs sip",
      "crypto or mutual fund tax india",
      "bitcoin vs mutual funds",
    ],
    art: { variant: "chart", palette: "brass" },
    keyTakeaways: [
      "Mutual funds are regulated by SEBI. Cryptocurrency has no investor protection regulator in India.",
      "Crypto profit is taxed at 30% plus cess. Long-term equity fund gains are tax-free up to ₹1.25 lakh a year, then taxed at 12.5%.",
      "Losses on mutual funds can be set off or carried forward. Crypto losses cannot.",
    ],
    bodyMarkdown: `Mutual funds pool money into shares, bonds or gold and are regulated by SEBI. Cryptocurrency is a digital asset with no underlying business and no investor protection regulator in India. Tax is also very different: crypto profit is taxed at 30% plus cess, while long-term equity fund gains are tax-free up to ₹1.25 lakh a year and taxed at 12.5% above that.

## Crypto vs mutual funds at a glance

| | Mutual funds | Cryptocurrency |
|---|---|---|
| What you own | Units backed by shares, bonds or gold | A digital token |
| Regulator | SEBI | None for investor protection |
| Who manages it | A licensed fund house | You |
| Price changes | Moderate to high, by fund type | Very high |
| Trading hours | Once-a-day price | All day, every day |
| Tax on gains | Depends on fund type and holding period | 30% plus cess |
| Loss set-off | Allowed | Not allowed |
| TDS on sale | None for residents | 1% above a yearly limit |

## How the risk differs

An equity mutual fund usually holds shares of many companies. If one fails, the others still have value. The fund can fall sharply in a bad market, but it owns real businesses that earn profit.

A cryptocurrency has no profit or interest behind it. Its price depends on demand alone, and it can drop to near zero. Splitting money across several coins does not remove this risk, because they often fall together.

## How regulation differs

SEBI sets rules on what a mutual fund can hold, what it can charge and what it must publish. A trustee and a separate custodian watch over the assets, and you can complain on SEBI's SCORES portal.

Crypto exchanges in India must register with FIU-IND and follow anti-money-laundering rules. That does not protect you if a coin collapses or an exchange stops withdrawals.

## Tax on the same ₹50,000 gain

| Where you made the gain | Tax | You keep |
|---|---|---|
| Crypto, any holding period | ₹15,600 | ₹34,400 |
| Equity fund held over 12 months, no other such gains | ₹0 | ₹50,000 |
| Equity fund held 12 months or less | ₹10,400 | ₹39,600 |

Crypto tax is 30% plus 4% cess. Short-term equity fund gains are taxed at 20% plus cess. Debt funds bought from April 2023 are taxed at your slab rate. The equity rows assume your other income already uses the basic exemption limit.

You can check your own numbers in the [crypto tax calculator](/calculators/crypto-tax) and the [capital gains calculator](/calculators/capital-gains).

## What happens when you lose money

Suppose you make ₹50,000 on one crypto coin and lose ₹50,000 on another. Your real profit is zero, but you still owe ₹15,600 on the winning coin.

With mutual funds, a loss on one fund can reduce the taxable gain on another. Unused losses can be carried forward for up to eight years if you file your return on time.

## SIP in crypto and SIP in mutual funds

A systematic investment plan (SIP) spreads purchases over time, so you do not depend on one day's price. That works for both. It lowers timing risk, but it does not make a risky asset safe. A mutual fund SIP can be tested in our [SIP calculator](/calculators/sip). No fair calculator can predict a crypto return.

## Questions to ask before choosing

1. When will I need this money? Neither equity funds nor crypto suit money needed soon.
2. Could I bear losing all of it? With crypto, that is possible.
3. Do I have an emergency fund and insurance first?
4. Can I keep the records that crypto tax needs?

If you are starting out, our [mutual funds guide for beginners](/blog/mutual-funds-beginners-india) covers the basics. If you are new to coins, start with [what cryptocurrency is](/blog/what-is-cryptocurrency-beginners-guide-india).

*This is a comparison for information only. It does not recommend a coin, fund or exchange.*`,
    faq: [
      {
        q: "Is there a crypto mutual fund in India?",
        a: "SEBI has not approved an Indian mutual fund scheme that invests directly in cryptocurrency. Be careful with any app or group that claims to sell one.",
      },
      {
        q: "Can I move money from crypto to mutual funds without tax?",
        a: "No. Selling crypto to buy a fund is a transfer, so the 30% tax applies to any profit first.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  3. Cryptocurrency vs Gold Investment in India                     */
  /* ------------------------------------------------------------------ */
  {
    slug: "cryptocurrency-vs-gold-investment-india",
    title: "Cryptocurrency vs gold: risk, tax and uses compared for India",
    metaTitle: "Cryptocurrency vs Gold in India: Risk, Tax and Safety",
    excerpt:
      "Gold has physical use and a long history. Crypto is newer and far more volatile. On a ₹1 lakh gain, crypto tax is ₹31,200 and long-term gold tax ₹13,000.",
    category: "Investing",
    readMinutes: 3,
    date: "Nov 18, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "cryptocurrency vs gold",
      "bitcoin vs gold",
      "crypto vs gold investment india",
      "is bitcoin digital gold",
      "crypto tax vs gold tax",
    ],
    art: { variant: "coins", palette: "brass" },
    keyTakeaways: [
      "Gold can fall too, but its price moves far less than most cryptocurrencies.",
      "Long-term gold gains are taxed at 12.5%. Crypto gains are taxed at 30% however long you hold.",
      "Gold can be pledged for a loan at Indian banks. Crypto cannot.",
    ],
    bodyMarkdown: `Gold is a physical metal with uses in jewellery and industry, and central banks hold it as a reserve. Cryptocurrency is a digital asset whose price depends on demand alone and moves far more sharply. On a ₹1 lakh profit, crypto tax is ₹31,200, while gold held for more than 24 months is taxed ₹13,000.

## Crypto vs gold at a glance

| | Gold | Cryptocurrency |
|---|---|---|
| What it is | A physical metal | A digital token |
| Track record | Thousands of years | Since 2009 |
| Price swings | Moderate | Very high |
| Regulated options | Gold ETFs and hallmarked jewellery | None for investor protection |
| Storage risk | Theft, locker cost | Hacking, lost keys |
| Loan against it | Yes, a gold loan | Not from banks |
| Long-term tax | 12.5% plus cess | 30% plus cess |
| Loss set-off | Allowed under capital gains rules | Not allowed |

## Is Bitcoin "digital gold"?

Bitcoin is called digital gold because its supply is limited to 21 million coins and no government controls it. The comparison has limits. Gold often holds up when share markets fall. Bitcoin has often fallen along with them, because many traders treat it as a risky asset. It also has a much shorter history.

## Tax on a ₹1,00,000 gain

| Asset and holding period | Tax with cess |
|---|---|
| Crypto, any period | ₹31,200 |
| Physical or digital gold, over 24 months | ₹13,000 |
| Gold ETF, over 12 months | ₹13,000 |
| Gold sold earlier | Your slab rate |

Crypto has two more rules that gold does not. A loss on one coin cannot reduce the gain on another, and buyers or exchanges cut 1% TDS on sales above a yearly limit. Test your own figures in the [crypto tax calculator](/calculators/crypto-tax).

## Cost to buy and hold

Gold jewellery and coins carry 3% GST, and jewellery adds a making charge. Gold ETFs avoid both but charge a small yearly fee and need a demat account.

Crypto exchanges charge a trading fee, a gap between the buy and sell price, and often a withdrawal fee. GST applies to the exchange's fee. For crypto tax, you cannot deduct any of these fees from your profit.

## Which is easier to sell or borrow against

Gold can be sold at almost any jeweller, and banks and finance companies give [gold loans](/blog/gold-loan-guide-india) against it. Gold ETFs sell on the stock exchange during market hours.

Crypto trades all day, but your money still has to come back through the exchange to your bank account. If the exchange pauses withdrawals, you wait.

## Scams to watch for

With gold, the main risk is low purity. Buy hallmarked pieces with a HUID and check it in the BIS Care app. With crypto, watch for fake apps, promised returns and people who ask you to send coins to "verify" a wallet. A crypto transfer cannot be reversed.

## How to think about the choice

Gold and crypto do different jobs. People usually hold gold to balance shares and for family use. Crypto is a high-risk bet that can go to zero. Before you choose, ask how you would feel if the value halved in a month, and whether you would need the money.

You can follow the [gold rate today](/gold-rate), or compare [digital gold with physical gold](/blog/gold-rate-digital-vs-physical-2026). For the basics of coins, read [what cryptocurrency is](/blog/what-is-cryptocurrency-beginners-guide-india).

*This article is for information only. It does not recommend gold, any coin or any exchange.*`,
    faq: [
      {
        q: "Are gold-backed crypto tokens the same as gold?",
        a: "No. A gold-backed token depends on the company that says it holds the metal. It is also likely to be treated as a virtual digital asset for tax, so the 30% rate can apply.",
      },
      {
        q: "Does gold need to be reported in my tax return?",
        a: "You report the gain when you sell. High earners who file Schedule AL also list the gold they own.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  4. Is Cryptocurrency Legal in India?                              */
  /* ------------------------------------------------------------------ */
  {
    slug: "is-cryptocurrency-legal-india",
    title: "Is cryptocurrency legal in India? The rules in December 2026",
    metaTitle: "Is Cryptocurrency Legal in India? Rules in December 2026",
    excerpt:
      "Owning and trading crypto is not illegal in India, but it is not legal tender and has no full law. See the tax, FIU registration and current status.",
    category: "Tax",
    readMinutes: 3,
    date: "Sep 4, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "is cryptocurrency legal in india",
      "is bitcoin legal in india",
      "crypto ban india",
      "crypto regulation india 2026",
      "fiu registered crypto exchange",
    ],
    art: { variant: "shield", palette: "deep" },
    keyTakeaways: [
      "Buying, holding and selling crypto is not banned in India, but crypto is not legal tender.",
      "Exchanges that serve Indian users must register with FIU-IND, wherever they are based.",
      "India has no separate crypto law as of December 2026.",
    ],
    bodyMarkdown: `Cryptocurrency is not illegal in India. You can buy, hold and sell it, and the government taxes the profit at 30%. But it is not legal tender, so nobody has to accept it as payment, and there is no separate crypto law that protects investors. Exchanges must register with the Financial Intelligence Unit (FIU-IND).

## What is allowed and what is not

| Question | Position in December 2026 |
|---|---|
| Can I own crypto? | Yes |
| Can I trade it? | Yes, and the profit is taxed |
| Is it legal tender? | No |
| Is there a crypto law? | No separate law yet |
| Must exchanges register? | Yes, with FIU-IND |
| Does registration mean approval? | No |
| Is there investor protection? | No regulator covers losses |

## How the rules developed

- **April 2018:** the RBI told banks not to serve crypto businesses.
- **4 March 2020:** the Supreme Court set aside that RBI circular.
- **April 2022:** the 30% tax on crypto profit began.
- **July 2022:** the 1% TDS on transfers began.
- **March 2023:** crypto businesses came under the anti-money-laundering law (PMLA).
- **1 April 2026:** the Income-tax Act 2025 replaced the 1961 Act and kept the same crypto tax rates.

The Supreme Court judgment struck down a banking restriction. It did not declare crypto to be a currency.

## What the government and RBI say

The RBI has warned about crypto risks for years and still opposes it. The government has taxed crypto without giving it legal status. In December 2026, Parliament's finance committee adopted a draft report on virtual digital assets. News reports say it does not support making crypto legal straight away, and asks for a review of the 30% tax because trading has moved to foreign platforms. A committee report is advice, not law.

## FIU registration and foreign exchanges

Any platform that serves Indian users and offers exchange, transfer or safekeeping of crypto must register with FIU-IND, even if it is based abroad. About 50 providers had registered, according to reports in 2025 and 2026.

In September 2026, FIU-IND sent notices to 15 platforms that had not complied and asked for their apps and websites to be blocked in India. If you hold coins on a platform like that, you may lose access without warning.

## Tax you must pay on crypto

Paying tax does not make crypto legal tender, but not paying it is an offence. The main rules are:

- 30% tax on profit, plus 4% cess
- 1% TDS on the sale value above a yearly limit
- No deduction for fees, only for the purchase cost
- No set-off of losses, and no carry forward
- Every transfer listed in Schedule VDA of your return

Our guide on [how to report crypto in your ITR](/blog/how-to-report-crypto-itr-schedule-vda) shows the steps, and the [crypto tax calculator](/calculators/crypto-tax) works out the amount.

## Is the digital rupee a cryptocurrency?

The digital rupee (e₹) is not a cryptocurrency. It is legal tender issued by the RBI in digital form, and its value is always one rupee. Private coins have no such backing. e-RUPI is different again: it is a prepaid digital voucher for a specific purpose.

## What this means for you

You will not break the law by owning crypto. You will break it if you hide the income, use it for money laundering or move money abroad outside the foreign exchange rules. You also carry the full risk if an exchange fails or a coin collapses. If you are new to this, read [what cryptocurrency is](/blog/what-is-cryptocurrency-beginners-guide-india) before you spend anything.

*Rules can change. This is general information, not legal advice.*`,
    faq: [
      {
        q: "Can a bank refuse a crypto payment from my account?",
        a: "Yes. There is no RBI ban on serving crypto customers, but a bank can apply its own risk checks and may ask about the source and purpose of the money.",
      },
      {
        q: "Is crypto mining legal in India?",
        a: "No law bans it. Coins you mine can be taxed as income, and the cost of mining is generally not allowed as a deduction when you sell. Ask a tax adviser before you file.",
      },
      {
        q: "Where do I complain about a crypto fraud?",
        a: "Call 1930 at once or report it at cybercrime.gov.in. Save the wallet address, transaction ID and chat records.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  5. How to Report Cryptocurrency in ITR - Schedule VDA Guide      */
  /* ------------------------------------------------------------------ */
  {
    slug: "how-to-report-crypto-itr-schedule-vda",
    title: "How to report crypto in ITR: Schedule VDA step by step",
    metaTitle: "How to Report Crypto in ITR: Schedule VDA Step by Step",
    excerpt:
      "Report every crypto sale in Schedule VDA of ITR-2 or ITR-3. See each column with an example, how to claim 1% TDS, and the 31 December 2026 deadline.",
    category: "Tax",
    readMinutes: 5,
    date: "Sep 4, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "schedule vda",
      "how to report crypto in itr",
      "crypto itr filing",
      "itr form for crypto income",
      "crypto tds refund",
    ],
    art: { variant: "card", palette: "deep" },
    keyTakeaways: [
      "Use ITR-2 for crypto held as an investment and ITR-3 for crypto trading as a business.",
      "Enter each transfer on its own line in Schedule VDA. A loss is shown as nil income.",
      "The last date for a belated return for FY 2025-26 is 31 December 2026.",
    ],
    bodyMarkdown: `Report crypto in Schedule VDA of your income tax return, with one line for every sale, swap or payment. Use ITR-2 if you held the crypto as an investment, or ITR-3 if trading is your business. Profit is taxed at 30% plus cess. For FY 2025-26, a late return can be filed until 31 December 2026.

## Which ITR form to use for crypto

| Your situation | Form |
|---|---|
| Crypto held as an investment, no business income | ITR-2 |
| Crypto trading treated as a business, or other business income | ITR-3 |
| ITR-1 or ITR-4 | Cannot be used, as they have no Schedule VDA |

A salaried person who made one crypto sale must therefore use ITR-2, even if ITR-1 was enough last year. Our guide to [which ITR form to file](/blog/which-itr-form-should-i-file) covers other cases.

## Records you need before you start

1. The full trade history from every exchange and wallet for the year.
2. The rupee value on the date of each purchase and sale.
3. Form 26AS and the Annual Information Statement (AIS), to check TDS.
4. Bank statements showing the money you paid in and took out.

A swap of one coin for another counts as a transfer. You need the rupee value on that day, even though no money reached your bank.

## What each column in Schedule VDA means

| Column | What to enter |
|---|---|
| Date of acquisition | The day you bought or received the coin |
| Date of transfer | The day you sold, swapped or spent it |
| Head of income | Capital gain or business income |
| Cost of acquisition | What you paid for the coin, without fees |
| Consideration received | The full sale value in rupees |
| Income | Sale value minus cost. Enter nil if it is a loss |

## Worked example with a profit and a loss

Riya, a made-up example, sold two coins in FY 2025-26.

| | Coin A | Coin B |
|---|---|---|
| Cost | ₹1,00,000 | ₹80,000 |
| Sale value | ₹1,60,000 | ₹60,000 |
| Real result | ₹60,000 profit | ₹20,000 loss |
| Income in Schedule VDA | ₹60,000 | Nil |

Tax is worked out on ₹60,000, not on ₹40,000:

- Tax at 30%: ₹18,000
- Cess at 4%: ₹720
- Total: ₹18,720
- TDS already cut at 1% of ₹2,20,000: ₹2,200
- Left to pay: ₹16,520

The ₹20,000 loss cannot be used this year or carried forward. The [crypto tax calculator](/calculators/crypto-tax) does the same sum for your figures.

## How to fill Schedule VDA step by step

1. Log in to incometax.gov.in and choose the assessment year. FY 2025-26 is AY 2026-27.
2. Pick ITR-2 or ITR-3.
3. In the schedule selection, tick Schedule VDA along with your other income.
4. Add a line for each transfer and fill in the columns.
5. Check that the total moves to Schedule CG, or to business income in ITR-3.
6. Open the TDS schedule and match the 1% credit with Form 26AS.
7. Pay any balance, submit the return and e-verify it within 30 days.

## How the 1% TDS works

TDS of 1% is cut from the sale value when crypto is transferred. It is taken from the seller, not added to a purchase. On an Indian exchange, the exchange usually handles it.

TDS applies once the yearly total crosses a limit. The limit is ₹50,000 if the payer is an individual or HUF with no business income or a small business, and ₹10,000 for others.

TDS is an advance payment, not an extra tax. If more was cut than you owe, you get the difference back as a refund. If the credit is missing from Form 26AS, ask the exchange to correct its TDS return. See [how to fix AIS and 26AS mismatches](/blog/ais-vs-form-26as-mismatch).

## Airdrops, staking rewards and gifts

Coins you receive without buying are harder to report, because the law has no separate rule for each kind.

- **Airdrops and staking rewards:** many tax advisers treat the value on the day you receive them as income at your slab rate. A later sale is then taxed at 30% on the rise in value.
- **Gifts:** crypto worth more than ₹50,000 in a year from someone who is not a relative is taxed at your slab rate. Gifts from relatives are exempt when you receive them.

If these amounts are large, ask a chartered accountant before you file.

## Deadlines for FY 2025-26

| Return | Last date |
|---|---|
| Original ITR-2 | 31 July 2026, now over |
| Belated return | 31 December 2026 |
| Revised return, if you already filed | 31 March 2027 |

A belated return can carry a late fee of up to ₹5,000 and 1% monthly interest on unpaid tax. A revised return filed after 31 December 2026 can also carry a fee. If you filed on time but left out crypto, revise the return now rather than wait for a notice.

For sales made from 1 April 2026, the Income-tax Act 2025 applies. The 30% rate and the 1% TDS stay the same, and you will report them in the return for tax year 2026-27.

## What happens if you do not report crypto

The tax department can see TDS on your sales in Form 26AS and AIS. Exchanges also have to report transactions. If the return does not match, you may get a notice, with tax, interest and a penalty that can be 50% or 200% of the tax on hidden income.

For the wider rules, read our [crypto tax guide for India](/blog/cryptocurrency-tax-india-2026).

*This article is general information. Tax on crypto can be complex, so take advice if you have many trades or foreign accounts.*`,
    faq: [
      {
        q: "Do I report crypto that I bought but did not sell?",
        a: "No tax is due and Schedule VDA is only for transfers. If your total income is high enough to need Schedule AL, you may have to list what you own. Coins on a foreign platform may also need Schedule FA.",
      },
      {
        q: "Can I show a hundred trades as one total?",
        a: "The schedule asks for each transfer separately. Many exchanges give a tax report that you can use to fill in the lines.",
      },
      {
        q: "Does the ₹12 lakh tax rebate cover crypto profit?",
        a: "No. The rebate does not reduce the 30% tax on crypto, so the tax is due even if your total income is low.",
      },
    ],
  },
];
