# PrivyRoll

Confidential payroll for DAOs and distributed teams, built for the iExec WTF Hackathon Summer Edition. PrivyRoll presents a private payroll workflow where recipient identities and amounts become Nox encrypted handles while settlement remains verifiable on Ethereum Sepolia.

## Live proof

The project builder completed the official Nox Hello World journey using the same wallet registered on DoraHacks.

- Network: Ethereum Sepolia (`11155111`)
- Deployer: `0x8b58a7b0ca52696bbc5934d1f9ae55224e8bdd18`
- Contract: `0xe4Cf2258f19aaeAa89084f1EE82bbE74d811B8fe`
- [Deployment transaction](https://sepolia.etherscan.io/tx/0x3224bfc78fa24109f57e8518a6a91f13fd05f2089730562bf387016f37f88a8c)
- [Verified source on Blockscout](https://eth-sepolia.blockscout.com/address/0xe4Cf2258f19aaeAa89084f1EE82bbE74d811B8fe?tab=contract)
- [Verified source on Sourcify](https://repo.sourcify.dev/11155111/0xe4Cf2258f19aaeAa89084f1EE82bbE74d811B8fe/)

The exact deployment record is stored in [`deployments/sepolia.json`](deployments/sepolia.json). The application UI currently labels its payroll transitions as a local demo; it does not misrepresent them as live payroll transfers.

## Run locally

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Nox integration

[`contracts/ConfidentialPiggyBank.sol`](contracts/ConfidentialPiggyBank.sol) uses the current Nox encrypted types and operations:

- `euint256` for encrypted state
- `externalEuint256` and proofs for private user inputs
- `Nox.fromExternal` to validate encrypted handles
- `Nox.add` and `Nox.sub` for confidential arithmetic
- `Nox.allowThis` and `Nox.allow` to persist contract and owner access

PrivyRoll extends this model from one encrypted balance to a payroll manifest: each amount is encrypted before submission, the treasury retains authorized reveal access, and public observers see only commitments and settlement evidence.

## Repository structure

- `src/app` - responsive payroll product interface
- `contracts` - deployed Nox Hello World contract source
- `deployments` - machine-readable Sepolia evidence
- `feedback.md` - iExec Nox onboarding feedback

## Submission work remaining

- Replace the UI's deterministic demo transition with Nox Handle SDK calls.
- Deploy the payroll-specific confidential contract.
- Publish a four-minute demo and required X post tagging `@iEx_ec`.

## License

MIT
