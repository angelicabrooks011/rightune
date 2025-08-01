# Rightune

**Tokenized Music Rights and Royalty Distribution Platform**

A decentralized Web3 platform for managing music rights, licensing, and automated royalty payments through smart contracts, enabling fair, transparent, and efficient collaboration between creators, producers, and rights holders.

---

## **Overview**

Rightune consists of nine main smart contracts that manage the end-to-end lifecycle of music assets and revenue:

1. **Rights Registry Contract** – Registers songs and contributors with immutable ownership metadata  
2. **Royalty Splitter Contract** – Automates distribution of incoming revenue to stakeholders  
3. **Usage Tracker Contract** – Integrates usage data (e.g., plays/streams) via oracles  
4. **Revenue Vault Contract** – Holds and manages payment flows securely  
5. **License Manager Contract** – Issues and tracks commercial, sync, or streaming licenses  
6. **Dispute Resolution Contract** – Facilitates resolution of ownership or payout conflicts  
7. **NFT Minter Contract** – Mints song-based NFTs for monetization and rights tracking  
8. **Governance DAO Contract** – Enables decentralized decision-making by token holders  
9. **Subscription Manager Contract** – Supports direct fan-to-artist recurring payments  

---

## **Features**

- Transparent and automated royalty payments  
- Immutable rights registration with full metadata  
- NFT-based monetization for songs and albums  
- On-chain licensing issuance and enforcement  
- DAO-driven governance and dispute resolution  
- Usage-based payment triggers from off-chain data  
- Fan-based subscriptions and supporter rewards  

---

## **Smart Contracts**

### **Rights Registry Contract**

- Registers songs, metadata, and ownership shares  
- Supports multiple contributors per asset  
- Immutable entry once verified  

### **Royalty Splitter Contract**

- Splits revenue based on ownership percentages  
- Triggered by vault deposit events  
- Compatible with streaming and licensing sources  

### **Usage Tracker Contract**

- Integrates with usage data oracles  
- Triggers royalty distribution logic  
- Stores verified usage records  

### **Revenue Vault Contract**

- Escrows payments from platforms and licensees  
- Initiates automated payouts via the Royalty Splitter  
- Transparent inflow/outflow audit trail  

### **License Manager Contract**

- Issues on-chain licenses for usage (sync, streaming, etc.)  
- Time-based or perpetual licensing terms  
- Enforces rights via smart contract validation  

### **Dispute Resolution Contract**

- Manages ownership or royalty disputes  
- DAO or third-party arbitrator model  
- Finalizes decisions on-chain  

### **NFT Minter Contract**

- Mints limited-edition music NFTs  
- Optional resale royalty integration  
- Links NFTs to Rights Registry for metadata  

### **Governance DAO Contract**

- Community-driven policy and platform management  
- Voting on fee structures, disputes, upgrades  
- Token-weighted proposal system  

### **Subscription Manager Contract**

- Fan-based recurring payments to artists  
- Access control via on-chain subscription status  
- Optional rewards and content gating  

---

## **Installation**

1. Install Clarinet CLI  
2. Clone this repository  
3. Run tests: `npm test`  
4. Deploy contracts: `clarinet deploy`  

---

## **Usage**

Each smart contract in Rightune can be deployed and upgraded independently. Refer to individual contract folders for configuration options, interface definitions, and example transactions.

---

## **Testing**

Tests are written using Vitest and can be run with:

```bash
npm test
```

## **License**

MIT License
