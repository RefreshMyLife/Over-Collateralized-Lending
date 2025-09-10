# 🏗 Over-Collateralized-Lending


A prototype decentralized lending protocol inspired by Aave and Compound.  
Smart contracts are written in Solidity, tested with Foundry, and integrated with a Next.js frontend using Wagmi + Viem.

## Features
- Deposit tokens as collateral
- Borrow other tokens against collateral
- Health factor calculation
- Liquidation when collateral ratio drops below threshold
- Simple UI for interacting with the protocol

⚙️ Built using NextJS, RainbowKit, Hardhat, Wagmi, Viem, and Typescript.

## Requirements

Before you begin, you need to install the following tools:

- [Node (>= v20.18.3)](https://nodejs.org/en/download/)
- Yarn ([v1](https://classic.yarnpkg.com/en/docs/install/) or [v2+](https://yarnpkg.com/getting-started/install))
- [Git](https://git-scm.com/downloads)

# 💳 Over-Collateralized Lending


📦 Environment 📚

> 💻 Start your local network (a blockchain emulator in your computer):

```sh
yarn chain
```

> 🛰️ in a second terminal window, 🛰 deploy your contract (locally):

```sh
yarn deploy
```

> 📱 in a third terminal window, start your 📱 frontend:

```sh
yarn start
```

📱 Open http://localhost:3000 to see the app.

> 👩‍💻 Restart `yarn chain` and then run `yarn deploy` whenever you want to deploy new or updated contracts to your local network. If you haven't made any contract changes, you can run `yarn deploy --reset` for a completely fresh deploy.

---

