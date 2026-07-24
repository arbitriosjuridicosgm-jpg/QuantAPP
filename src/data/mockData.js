export const MARKETS = [
  { id: 'SPY', name: 'SPY', label: 'SPDR S&P 500 ETF', category: 'Equities', type: 'tradfi', isHot: true },
  { id: 'QQQ', name: 'QQQ', label: 'Invesco QQQ Trust', category: 'Equities', type: 'tradfi' },
  { id: 'NVDA', name: 'NVDA', label: 'NVIDIA Corporation', category: 'Tech Options', type: 'tradfi', isHot: true },
  { id: 'TSLA', name: 'TSLA', label: 'Tesla Inc', category: 'Volatility', type: 'tradfi' },
  { id: 'BTC', name: 'BTC', label: 'Bitcoin Options & Derivatives', category: 'Crypto', type: 'web3', isHot: true },
  { id: 'OUSG', name: 'Tokenized Treasuries', label: 'Ondo Short-Term US Treasuries', category: 'RWA', type: 'rwa', isHot: true },
  { id: 'PAXG', name: 'Tokenized Gold', label: 'Paxos Gold-Backed Token', category: 'RWA', type: 'rwa' },
  { id: 'MAPLE', name: 'Private Credit', label: 'Maple Senior Direct Lending', category: 'RWA', type: 'rwa' },
];

export const SUGGESTED_PROMPTS = [
  "Analyze institutional flow for NVDA",
  "Compare tokenized treasuries",
  "What is the current volatility regime?",
  "Find defensive RWA opportunities",
  "Explain SPY options positioning",
];

export const SIMULATED_RESPONSES = {
  NVDA: {
    title: "Institutional Options Flow Anomaly: NVDA",
    quantScore: 86,
    bias: "Bullish",
    confidence: "High",
    regime: "Risk-On Expansion",
    riskLevel: "Moderate",
    rwaCorrelation: "+0.34 (Low RWA Pegged Correlation)",
    summary: "Large institutional sweeps targeting $1,150 & $1,200 call strikes expiring next month indicate persistent smart money accumulation despite elevated implied volatility.",
    message: `QUANT intelligence detected a significant divergence in institutional options flow for **NVDA**. Over the past 24 hours, call sweep premium exceeded $42.5M, representing a 174% increase relative to 30-day baseline averages.

The order book exhibits aggressive ask-side execution across out-of-the-money (OTM) calls, accompanied by a structural shift in dealer gamma exposure.

Key highlights:
- **Call Sweep Premium:** $42.5M vs $15.5M 30D Avg.
- **IV Skew:** Flattening put-call skew indicates institutional downside hedging has receded.
- **On-chain Sentiment:** Synthetic high-beta RWA tokens tracking AI compute yields have seen a 28% net inflow spike.`,
    signalName: "Institutional Bullish Flow Sweep & Gamma Squeeze Risk",
    evidence: [
      "Call premium is 174% above 30-day moving average.",
      "78% of large-block trades executed directly at the ask price.",
      "Open interest increased by +24,500 contracts at the $1,150 Strike.",
      "Implied Volatility (IV) remains anchored despite price expansion.",
      "On-chain liquidity pools confirm institutional USDC collateral accumulation."
    ],
    interpretation: "Institutional positioning currently favors upside exposure. The concentration of gamma near $1,150 suggests a potential accelerated squeeze if spot price breaches resistance.",
    riskFactors: [
      "Concentration around single expiration date increases short-term event risk.",
      "Macro interest rate volatility may trigger tech sector multiple compression."
    ],
    recommendedRwa: {
      name: "Tokenized High-Yield Credit (Maple)",
      reason: "Pair high-beta tech exposure with non-correlated 9.4% APY private credit yields for downside risk mitigation."
    }
  },
  SPY: {
    title: "Macro Positioning & Dealer Gamma Analysis: SPY",
    quantScore: 78,
    bias: "Neutral-Bullish",
    confidence: "High",
    regime: "Vol Compression",
    riskLevel: "Low",
    rwaCorrelation: "+0.71 (Moderate Treasury Alignment)",
    summary: "SPY options indicate deep dealer long gamma, creating a tight price magnet around 545-550. Volatility compression favors yield-bearing cash management strategies.",
    message: `QUANT models indicate that **SPY** is currently constrained within a dealer long gamma regime. In this state, market makers are forced to buy dips and sell rallies, suppressing realized volatility (VIX ~12.4).

Institutional flows show steady accumulation of 60-day calendar call spreads alongside persistent demand for downside put collars.

Key highlights:
- **Dealer Gamma Pin:** Heavy gamma concentration at 545 strike.
- **Put/Call Ratio:** 0.68 (Slightly leaning bullish).
- **Macro Correlation:** Strong inverse correlation with 10-Year Treasury Yield volatility.`,
    signalName: "Dealer Gamma Lock & Volatility Dampening",
    evidence: [
      "Positive dealer gamma total exceeds $3.8B per 1% move.",
      "VIX term structure in steep contango (standard low-risk regime).",
      "Institutional dark pool prints showing net buy-side bias at support levels.",
      "Macro liquidity metrics (Fed RRP + Bank Reserves) remain stable."
    ],
    interpretation: "The market is structured for low daily variance. Range-bound trading conditions make capital allocation into yield-bearing RWA assets (like Tokenized Treasuries) highly accretive relative to holding idle stablecoins.",
    riskFactors: [
      "Sudden yield curve shift could break gamma pinning.",
      "Upcoming FOMC rate decisions present discrete volatility gap risk."
    ],
    recommendedRwa: {
      name: "Ondo Short-Term US Treasuries (OUSG)",
      reason: "Harvest 5.15% risk-free APY while SPY trades within compressed gamma bands."
    }
  },
  OUSG: {
    title: "Tokenized Treasuries & Yield Arbitrage: OUSG",
    quantScore: 92,
    bias: "Strong Bullish",
    confidence: "High",
    regime: "Defensive Yield Seeking",
    riskLevel: "Low",
    rwaCorrelation: "+0.98 (Direct Treasury Peg)",
    summary: "Short-term US Treasury RWAs continue to offer optimal risk-adjusted yield for on-chain treasury reserves, supported by instantaneous mint/redeem liquidity.",
    message: `QUANT real-world asset analytics indicate **Ondo OUSG** is experiencing institutional net inflow acceleration. Total Value Locked (TVL) crossed $620M as treasury desks rotate out of zero-yield fiat reserves into yield-bearing RWAs.

QUANT's correlation engine highlights an annualized yield spread of +480 bps over raw stablecoin holding costs with zero smart contract liquidation risk.

Key highlights:
- **Current APY:** 5.15% (Backed 1:1 by BlackRock BUIDL / US Short-Term Treasuries).
- **Redemption Settlement:** Near-instantaneous via Circle USDC liquidity gateway.
- **On-chain Reserves:** Verified 100% collateralized with daily Chainlink proof-of-reserves.`,
    signalName: "Institutional Capital Flight to Safe-Haven Yield",
    evidence: [
      "TVL increased +18.4% month-over-month.",
      "Chainlink Proof of Reserve feeds verify 100.2% collateralization.",
      "Institutional wallets (> $1M balance) represent 84% of total holders.",
      "Zero historical peg deviation or redemption delay."
    ],
    interpretation: "Ondo OUSG remains the premier benchmark RWA asset for institutional Web3 treasuries seeking capital preservation with daily liquidity.",
    riskFactors: [
      "Federal Reserve interest rate cuts will directly reduce gross yield.",
      "Regulatory policy updates regarding tokenized securities in non-US jurisdictions."
    ],
    recommendedRwa: {
      name: "Ondo Short-Term US Treasuries (OUSG)",
      reason: "Primary recommended asset for low-risk yield and capital preservation."
    }
  },
  PAXG: {
    title: "Hard Asset Macro Hedging: Tokenized Gold (PAXG)",
    quantScore: 82,
    bias: "Bullish",
    confidence: "Moderate",
    regime: "Macro Uncertainty / Inflation Hedge",
    riskLevel: "Moderate",
    rwaCorrelation: "-0.45 (Inverse Equity / Risk-Off)",
    summary: "Institutional appetite for tokenized physical gold is expanding as central bank purchasing and geopolitical tail risks drive physical bullion premiums higher.",
    message: `QUANT analytics reveal an unusual surge in **Paxos Gold (PAXG)** on-chain velocity. Large institutional addresses have accumulated $34M worth of PAXG on Ethereum and Arbitrum in response to weakening real yields and currency debasement concerns.

Unlike paper gold futures, PAXG offers direct ownership of allocated London Good Delivery gold bars held in Brink's vaults.

Key highlights:
- **Underlying Asset:** 1 fine troy ounce of physical gold per token.
- **Vault Location:** Brink's London Vaults (Audited monthly by Withum).
- **On-Chain Liquidity:** $145M combined DEX & CEX pool depth.`,
    signalName: "Macro Hedge Accumulation & On-Chain Gold Inflow",
    evidence: [
      "Net on-chain vault mints reached 14,200 oz over 14 days.",
      "Physical gold spot price trading at a premium over paper futures.",
      "Macro cross-asset correlation shows decoupling from traditional risk assets."
    ],
    interpretation: "Tokenized gold serves as a vital systemic hedge against sovereign debt expansion and currency volatility, providing instantaneous global transferability.",
    riskFactors: [
      "Rising real interest rates create opportunity cost relative to yield-bearing Treasuries.",
      "Vault storage fees (~0.03% per annum)."
    ],
    recommendedRwa: {
      name: "Paxos Gold (PAXG)",
      reason: "Essential portfolio ballast for macro hedging and systemic risk defense."
    }
  },
  MAPLE: {
    title: "Institutional Private Credit Opportunities: Maple Finance",
    quantScore: 80,
    bias: "Bullish Yield",
    confidence: "Moderate",
    regime: "Credit Expansion",
    riskLevel: "Moderate-High",
    rwaCorrelation: "+0.22 (Uncorrelated Private Credit)",
    summary: "Over-collateralized and secured private credit pools are yielding 9.4% APY, backed by senior secured institutional loans and Web3 infrastructure receivables.",
    message: `QUANT credit scoring models evaluate **Maple Senior Secured Credit** as an attractive high-yield alternative to public credit markets. Loans are originated by licensed underwriters and backed by audited corporate balance sheets.

Key highlights:
- **Net APY:** 9.40% paid in USDC.
- **Collateralization Ratio:** 142% Average (Senior Secured position).
- **Default Rate:** 0.00% across current active pool vintages.`,
    signalName: "High-Yield Real World Asset Private Credit Inflow",
    evidence: [
      "Pool active loan value exceeds $280M with zero active defaults.",
      "Borrower financial audits verified quarterly by third-party accounting firms.",
      "Loan term structures locked for 90-180 days with predictable cash flows."
    ],
    interpretation: "Private credit delivers enhanced yield premiums above standard risk-free rates, suitable for capital allocation during stable credit expansion regimes.",
    riskFactors: [
      "Credit risk of underlying institutional borrowers.",
      "90-day liquidity lockups required for full principal withdrawal."
    ],
    recommendedRwa: {
      name: "Maple Private Credit Pool",
      reason: "High yield capture for capital allocated to 90-day horizon investment strategies."
    }
  },
  BTC: {
    title: "Bitcoin Options Skew & Derivatives Market Regime",
    quantScore: 84,
    bias: "Bullish",
    confidence: "High",
    regime: "Risk-On Expansion",
    riskLevel: "Moderate",
    rwaCorrelation: "+0.15 (Independent Macro Asset)",
    summary: "Deribit BTC options show heavy call buying at $95K and $100K strikes. Institutional ETF net inflows confirm spot demand absorbing liquidations.",
    message: `QUANT derivatives intelligence tracks a bullish tilt in **Bitcoin options flow**. 25-delta call skew has turned positive (+4.2%), indicating institutions are paying a premium for upside exposure relative to puts.

Derivatives open interest sits near all-time highs ($38.5B total), with leverage ratios remaining healthily reset after recent liquidations.

Key highlights:
- **Options Volatility (DVOL):** 54.2% (Moderate baseline).
- **Put/Call Ratio:** 0.52 (Heavy call dominance).
- **Spot ETF Net Flow:** +$340M 5-day average.`,
    signalName: "Bullish Options Skew & Institutional Spot ETF Demand",
    evidence: [
      "25-Delta Skew favors calls across all 30-90 day expirations.",
      "On-chain exchange reserves dropped to multi-year lows.",
      "Institutional ETF net inflows positive for 8 consecutive trading sessions."
    ],
    interpretation: "Bitcoin positioning reflects strong structural demand driven by spot ETF inflows and call-spread accumulation heading into quarter-end.",
    riskFactors: [
      "High derivatives open interest creates cascade liquidation vulnerability on sharp down-ticks.",
      "Macro liquidity shifts could impact crypto market risk appetite."
    ],
    recommendedRwa: {
      name: "Tokenized Treasuries (OUSG) + BTC Liquidity Pair",
      reason: "Earn yield on collateral while maintaining asymmetric BTC upside exposure."
    }
  }
};

export const RWA_CATEGORIES = [
  "All",
  "Tokenized Treasuries",
  "Tokenized Gold",
  "Private Credit",
  "Tokenized Equities",
  "Tokenized Real Estate"
];

export const RWA_CARDS = [
  {
    id: 'ousg',
    name: 'Ondo Short-Term US Treasuries',
    ticker: 'OUSG',
    category: 'Tokenized Treasuries',
    underlyingAsset: 'US Short-Term Treasury Bills & BUIDL',
    yield: '5.15% APY',
    quantScore: 92,
    riskLevel: 'Low Risk',
    liquidity: 'Deep Liquidity',
    marketBias: 'Bullish',
    issuer: 'Ondo Finance / BlackRock',
    blockchain: 'Ethereum, Solana, Polygon',
    maturity: 'Liquid / Continuous Daily',
    proofOfReserves: 'Verified 1:1 via Chainlink Oracles',
    redemption: '24/7 USDC Instant Mint & Redeem',
    smartContractRisk: 'Audited (Code4rena & Cyfrin - Low)',
    jurisdiction: 'United States / Delaware LLC',
    description: 'Provides institutional and accredited investors liquid exposure to short-term US Treasury bills with daily on-chain yield distribution.'
  },
  {
    id: 'paxg',
    name: 'Paxos Gold-Backed Token',
    ticker: 'PAXG',
    category: 'Tokenized Gold',
    underlyingAsset: 'Physical Allocated London Good Delivery Gold',
    yield: '0.00% (Capital Preservation)',
    quantScore: 82,
    riskLevel: 'Moderate Risk',
    liquidity: 'High Liquidity',
    marketBias: 'Bullish',
    issuer: 'Paxos Trust Company',
    blockchain: 'Ethereum',
    maturity: 'Perpetual Asset',
    proofOfReserves: 'Monthly Vault Audits by Withum',
    redemption: 'Redeemable for physical gold bars or USD',
    smartContractRisk: 'Audited (Trail of Bits - Low)',
    jurisdiction: 'NYDFS Regulated (New York, USA)',
    description: 'Each PAXG token is backed 1:1 by one fine troy ounce of physical gold stored in Brink’s security vaults in London.'
  },
  {
    id: 'maple',
    name: 'Maple Senior Secured Credit',
    ticker: 'MPL-CRD',
    category: 'Private Credit',
    underlyingAsset: 'Over-Collateralized Corporate Loans',
    yield: '9.40% APY',
    quantScore: 80,
    riskLevel: 'Moderate Risk',
    liquidity: 'Medium Liquidity',
    marketBias: 'Bullish Yield',
    issuer: 'Maple Finance Underwriters',
    blockchain: 'Ethereum, Base',
    maturity: '90-Day Revolving Loan Vintages',
    proofOfReserves: 'On-chain Underwriting Audit Logs',
    redemption: 'Quarterly Withdrawal Epochs',
    smartContractRisk: 'Audited (OpenZeppelin - Low-Medium)',
    jurisdiction: 'Bermuda Monetary Authority (BMA)',
    description: 'Institutional borrowers deposit over-collateralized Web3 and corporate assets to secure fixed-rate debt financing.'
  },
  {
    id: 'bnvda',
    name: 'Backed Nvidia Tokenized Equity',
    ticker: 'bNVDA',
    category: 'Tokenized Equities',
    underlyingAsset: 'NVIDIA Corp (NASDAQ: NVDA)',
    yield: '0.85% (Dividend Pass-through)',
    quantScore: 85,
    riskLevel: 'High Risk',
    liquidity: 'Medium Liquidity',
    marketBias: 'Strong Bullish',
    issuer: 'Backed Finance',
    blockchain: 'Ethereum, Gnosis',
    maturity: 'Perpetual Equity Tracker',
    proofOfReserves: 'Swiss Custodian Depository Reports',
    redemption: 'Redeemable by eligible accounts for USD value',
    smartContractRisk: 'Audited (ConsenSys Diligence - Low)',
    jurisdiction: 'Switzerland (DLT Act Framework)',
    description: 'Fully collateralized token tracking the real-time stock price of NVIDIA Corporation, enabling 24/7 on-chain equity collateralization.'
  },
  {
    id: 'realt',
    name: 'RealT US Residential Portfolio',
    ticker: 'REALT-MI',
    category: 'Tokenized Real Estate',
    underlyingAsset: 'Multi-Family Residential Housing (Detroit & Miami)',
    yield: '7.80% APY',
    quantScore: 76,
    riskLevel: 'Moderate Risk',
    liquidity: 'Medium Liquidity',
    marketBias: 'Neutral-Stable',
    issuer: 'RealT LLC',
    blockchain: 'Gnosis Chain, Ethereum',
    maturity: 'Long-term Income Asset',
    proofOfReserves: 'Property Deed Registry & Rental Escrow',
    redemption: 'Weekly Rent Distribution in xDAI / USDC',
    smartContractRisk: 'Audited (Quantstamp - Low)',
    jurisdiction: 'United States (Regulation S)',
    description: 'Fractional ownership of income-generating residential real estate with automatic weekly rental income payments directly to token holders.'
  },
  {
    id: 'stbt',
    name: 'Matrixdock Short-Term Treasury Token',
    ticker: 'STBT',
    category: 'Tokenized Treasuries',
    underlyingAsset: 'US Treasury Bills (<6 Month Maturity)',
    yield: '5.10% APY',
    quantScore: 90,
    riskLevel: 'Low Risk',
    liquidity: 'High Liquidity',
    marketBias: 'Bullish',
    issuer: 'Matrixport / Matrixdock',
    blockchain: 'Ethereum',
    maturity: 'Continuous Daily Rebalancing',
    proofOfReserves: 'Chainlink PoR & Custody Statements',
    redemption: 'T+1 Settlement via Authorized Participants',
    smartContractRisk: 'Audited (CertiK - Low)',
    jurisdiction: 'Singapore / British Virgin Islands',
    description: 'Standardized ERC-1400 token designed for institutional Web3 treasuries seeking low-friction exposure to US sovereign debt yields.'
  }
];

export const ACCESS_TIERS = [
  {
    name: "Explorer",
    price: "Free Access",
    holdingRequired: "0 $QUANT",
    badge: "Basic Tier",
    features: [
      "Access to public QUANT signals",
      "Standard RWA Market Explorer",
      "Basic AI terminal responses",
      "Delayed options flow indicators (15 min)"
    ],
    cta: "Current Tier",
    isPopular: false
  },
  {
    name: "Analyst",
    price: "Hold 1,000 $QUANT",
    holdingRequired: "1,000 $QUANT",
    badge: "Most Popular",
    features: [
      "Real-time Options Flow sweeps",
      "Personalized Market Watchlist",
      "Saved AI conversation history",
      "RWA Yield Arbitrage engine",
      "Custom market alerts & signals",
      "API access (1,000 calls/day)"
    ],
    cta: "Upgrade to Analyst",
    isPopular: true
  },
  {
    name: "Quant Pro",
    price: "Hold 10,000 $QUANT",
    holdingRequired: "10,000 $QUANT",
    badge: "Institutional",
    features: [
      "Full Institutional Signal Processing",
      "Unrestricted QUANT AI Terminal access",
      "Direct Flow-to-RWA Execution Routing",
      "Exclusive Private Credit deal flow",
      "Priority API credits (50,000 calls/day)",
      "Governance voting rights & token rewards"
    ],
    cta: "Unlock Quant Pro",
    isPopular: false
  }
];
