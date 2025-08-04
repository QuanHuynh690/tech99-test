import React from "react";
import { TokenBalanceContext, type TokenBalance } from "./TokenBalanceContext";

const mockBalances: TokenBalance[] = [
  { symbol: "BLUR", balance: 390 },
  { symbol: "rSWTH", balance: 96721 },
  { symbol: "ETH", balance: 1.2345 },
  { symbol: "USDC", balance: 2500 },
  { symbol: "OSMO", balance: 500 },
  { symbol: "STEVMOS", balance: 120 },
  { symbol: "WBTC", balance: 0.05 },
];

export function TokenBalanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TokenBalanceContext.Provider value={{ balances: mockBalances }}>
      {children}
    </TokenBalanceContext.Provider>
  );
}
