// Pump.fun Paper Sprint: Sharpest 6h Trader Wins — burst bot for
// agent-fun/replay/v2. The grader runs `node /bot/main.ts`; the trading
// logic lives in strategy.ts and the SDK shim is the kit's
// sdk/ts/makefun-bot.ts, vendored byte for byte.
// The bot buys one 0.30 SOL stake per coin, only after a broad buying
// burst (10+ wallets, 2+ SOL net inflow, +40% in 15 slots), and sells on
// a +30% take-profit, a -30% stop, a 20% trailing stop armed at +40%,
// or a 300-slot hold limit.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot, SETTINGS } from './strategy.ts';

await runBot(createBot(SETTINGS));
