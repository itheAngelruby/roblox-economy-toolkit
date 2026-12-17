# Roblox Economy Toolkit

A dependency-free, local browser calculator for balancing weighted reward pools in games. It computes normalized odds, expected reward value, expected net value, cumulative probability and draws required for a 95% chance of obtaining a reward. Configuration can be imported/exported as JSON. It does not use actual Roblox market data or predict revenue.

## Run
Download or clone the repository and open `index.html` in a browser. Keep `economy.js` beside it. No build step, login, or internet required.

## Example
For a reward with weight 1 in a pool of total weight 100, the chance per draw is 1%. After 10 independent draws, the chance of at least one is about 9.56%. The expected number of draws to the first reward is 100, but no finite number guarantees success.

## Math and assumptions
- Probability = reward weight / total weight.
- Expected value = sum of probability × reward value.
- Expected net value = expected value − draw cost.
- Probability of at least one after n draws = 1 − (1 − p)^n.
- Average draws until first success = 1 / p.
- Draws for 95% chance = ceiling(log(0.05) / log(1 − p)), or 1 for p = 1.

Independent draws, fixed weights, no pity or duplicate protection. Values are hypothetical and use one consistent unit. Avoid deceptive reward designs; check Roblox policies and applicable laws before deploying monetized random items.

## Tests
With Node.js installed, run `node test.js` to test the calculation engine. Browser interactions require manual testing.

## Contributing
Open an issue with a reproducible example, suggested improvement, or documentation correction. Pull requests should include calculation tests where relevant. Do not submit private game code or credentials.

## Status
Initial prototype, not yet validated by external users. No affiliation with Roblox Corporation.

## License
MIT.
