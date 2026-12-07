# Enclosure area fixture

A small JavaScript example of applying a flood fill to a fictional meadow. The fill starts at the horse and follows four directions. A fence or water tile blocks a step. Reaching a board edge means the horse can escape.

The `area` counts every tile the horse can reach, including its starting tile. An enclosure scores one point per reachable tile, plus four for each reachable apricot and minus two for each reachable thorn. An open meadow returns `score: null`.

The input is a rectangular array of strings containing one `H` for the horse. Use `.` for pasture, `#` for a fence, `~` for water, `A` for an apricot, and `T` for thorns.

```js
import { evaluateEnclosure } from './enclosure.mjs';

evaluateEnclosure([
  '.####',
  '#HAT#',
  '~...#',
  '#####',
]);
// { enclosed: true, area: 6, apricots: 1, thorns: 1, score: 8 }
```

The opening in the top left touches the horse diagonally. It stays outside the flood fill. A fenced-off pocket elsewhere also contributes nothing unless the horse can reach it.

## Run the tests

```sh
node --test enclosure.test.mjs
```

The example uses invented boards and covers the daily game's base terrain rules. The playable game additionally has paired trail markers, puzzle variants, and a workshop for testing custom boards. [Enclose Horse official rules](https://enclosehorse.org/#how-to-play)
