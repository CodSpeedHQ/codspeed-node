<div align="center">
<h1>codspeed-node</h1>

Node.js libraries to create CodSpeed benchmarks

[![CI](https://github.com/CodSpeedHQ/codspeed-node/actions/workflows/ci.yml/badge.svg)](https://github.com/CodSpeedHQ/codspeed-node/actions/workflows/ci.yml)
[![npm (scoped)](https://img.shields.io/npm/v/@codspeed/core)](https://www.npmjs.com/org/codspeed)
[![Discord](https://img.shields.io/badge/chat%20on-discord-7289da.svg)](https://discord.com/invite/MxpaCfKSqF)
[![CodSpeed Badge](https://img.shields.io/endpoint?url=https://codspeed.io/badge.json)](https://codspeed.io/CodSpeedHQ/codspeed-node)

</div>

## Documentation

Check out the [documentation](https://codspeed.io/docs/benchmarks/nodejs/overview) for complete integration instructions.

## Instruments

`codspeed-node` supports three CodSpeed instruments:

- **[CPU Simulation](https://codspeed.io/docs/instruments/cpu)**: deterministic, low-variance measurements for CPU-bound code on standard CI runners.
- **[Walltime](https://codspeed.io/docs/instruments/walltime)**: real elapsed wall-clock time on bare-metal [Macro Runners](https://codspeed.io/docs/features/macro-runners), covering I/O, database queries, network calls, and async workloads (supported by `@codspeed/vitest-plugin`, `@codspeed/tinybench-plugin`, and `@codspeed/playwright-plugin`).
- **[Memory](https://codspeed.io/docs/instruments/memory)**: native heap allocation counts and peak RSS tracking.

## Packages

This mono-repo contains the integration packages for using CodSpeed with Node.js:

- [`@codspeed/vitest-plugin`](./packages/vitest-plugin): vitest compatibility layer for CodSpeed
- [`@codspeed/tinybench-plugin`](./packages/tinybench-plugin): tinybench compatibility layer for CodSpeed
- [`@codspeed/benchmark.js-plugin`](./packages/benchmark.js-plugin): Benchmark.js compatibility layer for CodSpeed
- [`@codspeed/core`](./packages/core): The core library used to integrate with Codspeed runners
