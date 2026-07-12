# iExec Nox developer feedback

## First-run observations

The hackathon page links to a `nox-hardhat-starter` repository that currently returns a GitHub “repository not found” response. The published `@iexec-nox/nox-hardhat-plugin` package and plugin repository are discoverable, but a working starter link would remove the largest first-run obstacle.

The Hello World contract currently imports protocol contracts that require Solidity `^0.8.35`, while the tutorial text says to compile with `0.8.27+` and Remix initially selects `0.8.34`. Selecting `0.8.35` resolves the parser errors, but the exact minimum should be stated next to the Remix link.

The Nox SDK Playground repeatedly returned `User denied request signature` without opening an OKX Wallet prompt, even though the same wallet connected to Remix and deployed successfully on Sepolia. A wallet compatibility note and explicit supported-provider list would make this failure actionable.

## Suggested improvements

1. Link the active example project from the Nox documentation and DoraHacks page.
2. Publish a minimal Sepolia example that includes encryption, contract invocation, reveal authorization, and explorer verification.
3. Document the boundary between local Hardhat simulation and the hosted Nox stack explicitly.
4. Add copyable environment validation commands before the first deployment step.

## Deployment evidence

The official confidential piggy bank compiled with Solidity `0.8.35`, deployed successfully on Sepolia, and verified automatically on Blockscout and Sourcify. Evidence is recorded in `deployments/sepolia.json`.
