import { createContext, useContext } from "react";

export interface TokenBalance {
  symbol: string;
  balance: number;
}

interface TokenBalanceContextProps {
  balances: TokenBalance[];
}

export const TokenBalanceContext = createContext<TokenBalanceContextProps>({
  balances: [],
});

export const useTokenBalances = () => useContext(TokenBalanceContext);
