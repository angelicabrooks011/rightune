// tests/revenue-vault.test.ts
import { describe, it, expect, beforeEach } from "vitest";

const mockContract = {
  admin: "ST1ADMINADDRESS0000000000000000000000000",
  totalInflow: 0n,
  balances: new Map<string, bigint>(),
  authorizedPayers: new Map<string, boolean>(),

  isAdmin(caller: string) {
    return caller === this.admin;
  },

  addAuthorizedPayer(caller: string, payer: string) {
    if (!this.isAdmin(caller)) return { error: 101 }; // ERR-NOT-ADMIN
    if (this.authorizedPayers.has(payer)) return { error: 103 }; // ERR-ALREADY-AUTHORIZED
    this.authorizedPayers.set(payer, true);
    return { value: true };
  },

  removeAuthorizedPayer(caller: string, payer: string) {
    if (!this.isAdmin(caller)) return { error: 101 }; // ERR-NOT-ADMIN
    if (!this.authorizedPayers.has(payer)) return { error: 104 }; // ERR-NOT-FOUND
    this.authorizedPayers.delete(payer);
    return { value: true };
  },

  deposit(caller: string, recipients: string[], amounts: bigint[]) {
    if (!this.authorizedPayers.has(caller)) return { error: 100 }; // ERR-NOT-AUTHORIZED
    if (recipients.length !== amounts.length) return { error: 105 }; // Mismatched list lengths

    let total = 0n;
    for (let i = 0; i < recipients.length; i++) {
      const current = this.balances.get(recipients[i]) ?? 0n;
      this.balances.set(recipients[i], current + amounts[i]);
      total += amounts[i];
    }

    this.totalInflow += total;
    return { value: true };
  },

  withdraw(caller: string) {
    const balance = this.balances.get(caller) ?? 0n;
    if (balance === 0n) return { error: 102 }; // ERR-NO-BALANCE
    this.balances.set(caller, 0n);
    return { value: balance };
  },

  getBalance(user: string) {
    return this.balances.get(user) ?? 0n;
  },

  isAuthorizedPayer(payer: string) {
    return this.authorizedPayers.has(payer);
  },

  getTotalInflow() {
    return this.totalInflow;
  },

  transferAdmin(caller: string, newAdmin: string) {
    if (!this.isAdmin(caller)) return { error: 101 };
    this.admin = newAdmin;
    return { value: true };
  },
};

describe("Rightune Revenue Vault Contract", () => {
  const admin = "ST1ADMINADDRESS0000000000000000000000000";
  const payer = "ST2PAYERADDRESS0000000000000000000000000";
  const userA = "ST3USERAADDRESS0000000000000000000000000";
  const userB = "ST3USERBADDRESS0000000000000000000000000";

  beforeEach(() => {
    mockContract.admin = admin;
    mockContract.totalInflow = 0n;
    mockContract.balances = new Map();
    mockContract.authorizedPayers = new Map();
  });

  it("should authorize a payer by admin", () => {
    const res = mockContract.addAuthorizedPayer(admin, payer);
    expect(res).toEqual({ value: true });
    expect(mockContract.isAuthorizedPayer(payer)).toBe(true);
  });

  it("should reject payer authorization from non-admin", () => {
    const res = mockContract.addAuthorizedPayer(userA, payer);
    expect(res).toEqual({ error: 101 }); // ERR-NOT-ADMIN
  });

  it("should deposit funds from an authorized payer", () => {
    mockContract.addAuthorizedPayer(admin, payer);
    const result = mockContract.deposit(payer, [userA, userB], [100n, 200n]);
    expect(result).toEqual({ value: true });
    expect(mockContract.getBalance(userA)).toBe(100n);
    expect(mockContract.getBalance(userB)).toBe(200n);
    expect(mockContract.getTotalInflow()).toBe(300n);
  });

  it("should fail deposit from non-authorized payer", () => {
    const result = mockContract.deposit(userA, [userA], [100n]);
    expect(result).toEqual({ error: 100 });
  });

  it("should fail deposit with mismatched recipient/amount list", () => {
    mockContract.addAuthorizedPayer(admin, payer);
    const result = mockContract.deposit(payer, [userA], [100n, 200n]);
    expect(result).toEqual({ error: 105 });
  });

  it("should allow a user to withdraw funds", () => {
    mockContract.addAuthorizedPayer(admin, payer);
    mockContract.deposit(payer, [userA], [250n]);
    const res = mockContract.withdraw(userA);
    expect(res).toEqual({ value: 250n });
    expect(mockContract.getBalance(userA)).toBe(0n);
  });

  it("should prevent withdrawal if balance is zero", () => {
    const res = mockContract.withdraw(userA);
    expect(res).toEqual({ error: 102 });
  });

  it("should transfer admin rights", () => {
    const newAdmin = userA;
    const result = mockContract.transferAdmin(admin, newAdmin);
    expect(result).toEqual({ value: true });
    expect(mockContract.admin).toBe(newAdmin);
  });

  it("should prevent non-admin from transferring admin", () => {
    const result = mockContract.transferAdmin(userA, userB);
    expect(result).toEqual({ error: 101 });
  });
});
