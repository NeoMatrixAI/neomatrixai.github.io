// posts_data.js: the running list of blog posts. The landing page's /blog
// section has top-level tabs for the platform (X, Substack); Substack shows
// Axiom and Vertex side by side. Every list is newest-first, title only, no
// date shown. Add one entry here each time a real post goes live (Substack
// article or X post); no cap on how many entries can exist per team in this
// array, but index.html's renderTeam() only shows the latest 3 per team as
// large image cards (see its .slice(0, 3)) so the homepage doesn't grow
// unbounded — older ones still exist here, just not shown there.
//
// Schema per entry:
//   title    : the post's real title, verbatim (string)
//   subtitle : optional, one line, shown under the title on the landing
//              page. Leave it off a post with no real subtitle yet, it
//              just renders without one, never invent one.
//   platform : 'substack' | 'x'
//   team     : 'axiom' | 'vertex', required for a Substack post; omit for X.
//   url      : the REAL, live, public URL, never a placeholder or draft link
//   date     : 'YYYY-MM-DD', the actual publish date (used for sort order only)
//   example  : true while `url` is still a Substack draft link (not public
//              yet). The title links to the team's Substack page instead of
//              the draft URL. Remove this field (or set to false) the
//              moment the post actually goes live on Substack.
//   localUrl : optional, e.g. 'blog/axiom/001-hello-axiom.html'. Set once a
//              real article page exists on this site (see blog/README.md
//              for how those pages get made). When present, any page that
//              renders this list links here instead of Substack, `example`
//              or not — this always wins over the Substack fallback.
//   placeholder : true for a slot with no real next post yet. Renders a
//              generic "more coming" title/thumbnail instead of a specific
//              unpublished title, so the landing page never implies a
//              particular article exists before it does. Remove this field
//              (and fill in the real title/subtitle) once a real draft for
//              that slot exists.
//   thumb    : optional, e.g. 'blog/axiom/001-hello-axiom/diagram.png'. The
//              actual image shown in the landing-page card's thumbnail box.
//              Leave it off and the card falls back to a plain team-initial
//              monogram (never invent a thumb path that doesn't exist).
//
// Teams, for reference: Axiom = trading systems & infrastructure team,
// Vertex = quantitative alpha research team.
const LATEST_POSTS = [
    // Posts sharing a date keep this array's order (the sort is stable), so
    // within one team, entries go in the actual draft/publish order (001,
    // 002, ...), not by within-day timestamp. Each article's sidebar list
    // numbers posts by this same array order, so the number is the post number.
    { title: 'Nobody Approves These Trades',
      subtitle: 'Forty-five minutes of orders nobody approved cost Knight Capital more than $460 million. We run one where nobody approves orders either.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/001-nobody-approves-these-trades.html',
      thumb: 'blog/axiom/001-nobody-approves-these-trades/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/nobody-approves-these-trades?r=8y6w3o', date: '2026-09-23' },
    { title: 'The Text File That Ran Real Money',
      subtitle: 'Netflix built a tool to kill its own servers at random, so nothing could depend on one. Our old trading engine passed real orders through a text file.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/002-the-text-file-that-ran-real-money.html',
      thumb: 'blog/axiom/002-the-text-file-that-ran-real-money/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/the-text-file-that-ran-real-money?r=8y6w3o', date: '2026-09-23' },
    { title: 'One Number. Dozens of Strategies.',
      subtitle: 'Many strategies share one exchange account, and the exchange sees one net position per coin. Compositor writes down whose share is whose before each order.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/003-one-number-dozens-of-strategies.html',
      thumb: 'blog/axiom/003-one-number-dozens-of-strategies/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/one-number-dozens-of-strategies?r=8y6w3o', date: '2026-09-30' },
    { title: 'You Think Placing a Trade Is One Step. It\'s Six.',
      subtitle: 'Both US sprint relays dropped the baton in Beijing in 2008. A trade in our system is a six-stage relay, and every failure in this post happened at a handoff.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/004-you-think-placing-a-trade-is-one-step-its-six.html',
      thumb: 'blog/axiom/004-you-think-placing-a-trade-is-one-step-its-six/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/you-think-placing-a-trade-is-one?r=8y6w3o', date: '2026-10-14' },
    { title: 'Our Backtester Couldn\'t Buy 0.887 Bitcoin, So We Built Our Own',
      subtitle: 'Ariane 5 broke apart because reused code assumed a number would always fit. Our first backtester was reused too, and it assumed every trade was a whole share.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/005-our-backtester-couldnt-buy-0887-bitcoin-so-we-built-our-own.html',
      thumb: 'blog/axiom/005-our-backtester-couldnt-buy-0887-bitcoin-so-we-built-our-own/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/our-backtester-couldnt-buy-0887-bitcoin?r=8y6w3o', date: '2026-10-28' },
    { title: 'Backtest and Live Shared a Spec. Now They Share the Bytes.',
      subtitle: 'Two programs sharing one spec lost NASA a Mars orbiter. Our backtest and live engines once shared a spec too. Now live trading runs a hash-pinned copy of the backtest engine\'s files.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/006-backtest-and-live-shared-a-spec-now-they-share-the-bytes.html',
      thumb: 'blog/axiom/006-backtest-and-live-shared-a-spec-now-they-share-the-bytes/thumb.png',
      url: 'https://neomatrixai.substack.com/p/backtest-and-live-shared-a-spec-now?r=8y6w3o&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', date: '2026-11-04' },
    { title: 'Nothing Crashed. An Empty List Shut Down Three Live Sessions.',
      subtitle: 'A quiet alarm screen hid a failing grid in 2003. An empty list told our cleanup process that nothing was running. It shut down three live sessions.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/007-nothing-crashed-an-empty-list-shut-down-three-live-sessions.html',
      thumb: 'blog/axiom/007-nothing-crashed-an-empty-list-shut-down-three-live-sessions/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/nothing-crashed-an-empty-list-shut?r=8y6w3o&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', date: '2026-11-11' },
    { title: 'Binance Rejects the Safe Way to Replace a Stop-Loss',
      subtitle: 'In our demo tests, Binance rejected the safe way to swap a protective order. Our adapter cancels first and leaves a gap on purpose, and this is how long the gap stays open.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/008-binance-rejects-the-safe-way-to-replace-a-stop-loss.html',
      thumb: 'blog/axiom/008-binance-rejects-the-safe-way-to-replace-a-stop-loss/thumb.png',
      url: 'https://neomatrixai.substack.com/p/binance-rejects-the-safe-way-to-replace-a-stop-loss?r=8y6w3o', date: '2026-11-18' },
    { title: 'Bitget Let Us Place a Stop-Loss But Not Cancel It',
      subtitle: 'Hawaii\'s alert system could send a missile warning but had no procedure to retract one. Our Bitget spot stops had the same shape: placed in one call, then neither listed nor canceled.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/009-bitget-let-us-place-a-stop-loss-but-not-cancel-it.html',
      thumb: 'blog/axiom/009-bitget-let-us-place-a-stop-loss-but-not-cancel-it/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/bitget-let-us-place-a-stop-loss-but-not-cancel-it?r=8y6w3o', date: '2026-11-25' },
    { title: 'A Close Order Says Buy on Bitget, Sell on Binance',
      subtitle: 'A co-pilot at Tenerife said "we are now at take-off" and the controller heard a position, not an action. One word in our order requests has the same problem between two exchanges.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/010-a-close-order-says-buy-on-bitget-sell-on-binance.html',
      thumb: 'blog/axiom/010-a-close-order-says-buy-on-bitget-sell-on-binance/thumb.png',
      url: 'https://neomatrixai.substack.com/p/a-close-order-says-buy-on-bitget-sell-on-binance', date: '2026-12-02' },
    { title: 'Introducing Latent: The Backtesting Engine Behind Autonomous Alpha Research',
      subtitle: 'Latent, part 1. A backtester that behaves like the live account, with the remaining gap measured.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/011-introducing-latent-the-backtesting-engine-behind-autonomous-alpha-research.html',
      thumb: 'blog/axiom/011-introducing-latent-the-backtesting-engine-behind-autonomous-alpha-research/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/introducing-latent-the-backtesting', date: '2026-12-09' },
    { title: 'Rust Wouldn\'t Have Fixed Our Slow Backtester',
      subtitle: 'Latent, part 2. We profiled 273 backtests before deciding on a Rust rewrite. The loop Rust would replace was 2.40 percent of job time, so we changed how we fetch data.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/012-rust-wouldnt-have-fixed-our-slow-backtester.html',
      thumb: 'blog/axiom/012-rust-wouldnt-have-fixed-our-slow-backtester/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/rust-wouldnt-have-fixed-our-slow', date: '2026-12-16' },
    { title: 'What Our Trading Tests Missed',
      subtitle: 'Two of our nine release checks had never successfully retrieved their data. Our deployments still passed.',
      platform: 'substack', team: 'axiom', localUrl: 'blog/axiom/013-what-our-trading-tests-missed.html',
      thumb: 'blog/axiom/013-what-our-trading-tests-missed/thumb.png',
      url: 'https://neomatrixai.substack.com/p/what-our-trading-tests-missed?r=8y6w3o&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', date: '2026-12-24' },
    { title: 'Your Backtest Is Lying. Here’s How We Catch It.',
      subtitle: 'Vertex is NeoMatrix\'s alpha research team. This series shows how signals are reasoned out and built.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/001-your-backtest-is-lying.html',
      thumb: 'blog/vertex/001-your-backtest-is-lying/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/your-backtest-is-lying-heres-how?r=8y6w3o', date: '2026-09-23' },
    { title: 'Bitcoin Is Fractal. That’s Not the Edge You Think.',
      subtitle: 'A single roughness number hides the question that actually matters.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/002-bitcoin-is-fractal.html',
      thumb: 'blog/vertex/002-bitcoin-is-fractal/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/bitcoin-is-fractal-thats-not-the?r=8y6w3o', date: '2026-09-23' },
    { title: 'Four Alphas or Four Million: When Breadth Costs Capacity',
      subtitle: 'Breadth costs capacity when it demands speed, illiquidity or crowding.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/003-four-alphas-or-four-million.html',
      thumb: 'blog/vertex/003-four-alphas-or-four-million/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/four-alphas-or-four-million-when?r=8y6w3o', date: '2026-09-30' },
    { title: 'How Three Weak Signals Make One Strong Trade',
      subtitle: 'A crypto composite that trades only where three measurements agree.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/004-how-three-weak-signals-make-one-strong-trade.html',
      thumb: 'blog/vertex/004-how-three-weak-signals-make-one-strong-trade/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/how-three-weak-signals-make-one-strong?r=8y6w3o', date: '2026-10-14' },
    { title: 'The Diversifier That Cost More Than It Earned',
      subtitle: 'Zero correlation helps only when a leg survives its costs.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/005-the-diversifier-that-cost-more-than-it-earned.html',
      thumb: 'blog/vertex/005-the-diversifier-that-cost-more-than-it-earned/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/the-diversifier-that-cost-more-than?r=8y6w3o', date: '2026-10-28' },
    { title: 'The Most Expensive Number in a Backtest',
      subtitle: 'A research program is a search, and searches find luck.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/006-the-most-expensive-number-in-a-backtest.html',
      thumb: 'blog/vertex/006-the-most-expensive-number-in-a-backtest/thumb.jpg',
      url: 'https://neomatrixai.substack.com/p/the-most-expensive-number-in-a-backtest?r=8y6w3o&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', date: '2026-11-06' },
    { title: 'Rookie mistake no. 1: the oracle backtester problem',
      subtitle: 'At 06:00 it knew the price from 23:45. We traced why.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/007-oracle-backtester.html',
      thumb: 'blog/vertex/007-oracle-backtester/thumb.png',
      url: 'https://neomatrixai.substack.com/p/rookie-mistake-no-1-the-oracle-backtester?r=8y6w3o', date: '2026-11-13' },
    { title: 'Rookie mistake no. 2: the zombie feed problem',
      subtitle: 'One column sat at 98.28 for 203 days. Nothing complained.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/008-zombie-feed.html',
      thumb: 'blog/vertex/008-zombie-feed/thumb.png',
      url: 'https://neomatrixai.substack.com/p/rookie-mistake-no-2-the-zombie-feed?r=8y6w3o', date: '2026-11-20' },
    { title: 'Rookie mistake no. 3: the leaky bucket problem',
      subtitle: 'We discarded it for losing money. The fees did that.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/009-leaky-bucket.html',
      thumb: 'blog/vertex/009-leaky-bucket/thumb.png',
      url: 'https://neomatrixai.substack.com/p/rookie-mistake-no-3-the-leaky-bucket', date: '2026-11-27' },
    { title: 'Introducing NeoQuant, the Quant Desk That Never Sleeps',
      subtitle: 'NeoQuant, part 1. Research capacity, turned from a hiring problem into a hardware decision.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/010-introducing-neoquant.html',
      thumb: 'blog/vertex/010-introducing-neoquant/thumb.png',
      url: 'https://neomatrixai.substack.com/p/introducing-neoquant-the-quant-desk', date: '2026-12-04' },
    { title: 'Team Vertex Fund: +15.0% Through a 53% Bitcoin Crash',
      subtitle: 'A full year\'s category return, earned in six months.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/011-team-vertex-fund-six-months.html',
      thumb: 'blog/vertex/011-team-vertex-fund-six-months/thumb.png',
      url: 'https://neomatrixai.substack.com/p/team-vertex-fund-150-through-a-53', date: '2026-12-11' },
    { title: 'Inside NeoQuant: Every Alpha Earns Its Seat',
      subtitle: 'NeoQuant, part 2. Every strategy NeoQuant keeps passed fixed tests it could have failed, and every one it turned away has its reason on file.',
      platform: 'substack', team: 'vertex', localUrl: 'blog/vertex/012-inside-neoquant-every-alpha-earns-its-seat.html',
      thumb: 'blog/vertex/012-inside-neoquant-every-alpha-earns-its-seat/thumb.png',
      url: 'https://neomatrixai.substack.com/p/inside-neoquant-every-alpha-earns', date: '2026-12-18' },
];
