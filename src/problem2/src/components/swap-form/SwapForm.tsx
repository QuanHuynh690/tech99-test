// SwapForm.tsx
import React, { useEffect, useState } from "react";
import Select from "../select/Select";
import { ArrowsUpDownIcon } from "@heroicons/react/24/solid";
import AmountInput from "../input/Input";
import { useTokenBalances } from "../../context/TokenBalanceContext";

export type TokenRes = {
  currency: string;
  date: Date;
  price: number;
};
export type Token = {
  symbol: string;
  logoURI: string;
  price: number;
};

interface Props {
  tokens: Token[];
}

export const SwapForm: React.FC<Props> = ({ tokens }) => {
  const [fromToken, setFromToken] = useState<Token | null>(null);
  const [toToken, setToToken] = useState<Token | null>(null);
  const [fromAmount, setFromAmount] = useState("");
  const [isSwapping, setIsSwapping] = useState(false);
  const [toAmount, setToAmount] = useState("0");
  const { balances } = useTokenBalances();

  const findBalance = (token: string | undefined) => {
    if (!token) {
      return 0;
    }
    return balances.find((i) => i.symbol === token)?.balance || 0;
  };
  const fromBalance = findBalance(fromToken?.symbol);
  const toBalance = findBalance(toToken?.symbol);

  const convertToken = (
    fromAmount: string,
    fromPrice: number | undefined,
    toPrice: number | undefined
  ) => {
    if (!fromToken || !toToken || !fromAmount) {
      return "0";
    }

    if (!fromPrice || !toPrice) {
      return "0";
    }

    const amount = parseFloat(fromAmount);
    if (isNaN(amount)) return;

    const result = (amount * fromPrice) / toPrice;
    return result.toFixed(6);
  };
  function handleChangeDirection() {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount("0");
    setToAmount("0");
  }
  useEffect(() => {
    if (!fromToken || !toToken || !fromAmount) {
      setToAmount("0");
      return;
    }

    if (!fromToken.price || !toToken.price) {
      setToAmount("0");
      return;
    }

    const amount = parseFloat(fromAmount);
    if (isNaN(amount)) return;

    const result = (amount * fromToken.price) / toToken.price;
    setToAmount(result.toFixed(6));
  }, [fromAmount, fromToken, toToken]);

  const handleSwap = () => {
    if (!fromToken || !toToken || !fromAmount) return;

    setIsSwapping(true);
    setTimeout(() => {
      alert(
        `Swapped ${fromAmount} ${fromToken.symbol} to ~${toAmount} ${toToken.symbol}`
      );
      setIsSwapping(false);
    }, 1500);
  };

  return (
    <div className="max-w-md w-full bg-gray-900 rounded-2xl shadow-xl p-3 space-y-2">
      <h2 className="text-xl font-semibold text-gray-500">Swap</h2>

      {/* From Token */}
      <div className="rounded-xl bg-gray-800 p-4">
        <div className="flex flex-row items-start justify-between">
          <div className="flex items-center gap-2">
            <Select
              tokenList={tokens}
              handleChangeToken={setFromToken}
              currentToken={fromToken}
            />
          </div>
          <AmountInput
            value={fromAmount}
            onChange={setFromAmount}
            balance={fromBalance}
          />
        </div>
        {fromToken && (
          <div className="flex flex-row items-start justify-between mt-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <p>Balance: </p>
              <p>
                {fromBalance} {fromToken?.symbol}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <p>≈$</p>
              <p>{fromBalance * fromToken.price}</p>
            </div>
          </div>
        )}
      </div>
      <div className="relative">
        <button
          className="absolute top-0 left-1/2 -translate-1/2 cursor-pointer"
          onClick={handleChangeDirection}
        >
          <ArrowsUpDownIcon className="size-8 box-content fill-white/80 border-8 rounded-full p-1 bg-gray-800 border-gray-900 hover:bg-gray-700 hover:fill-white" />
        </button>
      </div>

      {/* To Token */}
      <div className="rounded-xl bg-gray-800 p-4">
        <div className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <Select
              tokenList={tokens}
              handleChangeToken={setToToken}
              currentToken={toToken}
            />
          </div>
          <AmountInput value={toAmount} balance={toBalance} />
        </div>
        {toToken && (
          <div className="flex flex-row items-start justify-between mt-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <p>Balance: </p>
              <p>
                {toBalance} {toToken?.symbol}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <p>≈$</p>
              <p>{toBalance * toToken.price}</p>
            </div>
          </div>
        )}
      </div>

      {/* Compare currency */}
      {fromToken && toToken && (
        <p className="text-right text-xs text-gray-400">
          1 {fromToken?.symbol} ={" "}
          {convertToken("1", fromToken?.price, toToken?.price)}{" "}
          {toToken?.symbol}
        </p>
      )}

      {/* Swap Button */}
      <button
        disabled={
          isSwapping ||
          !fromToken ||
          !toToken ||
          !fromAmount ||
          fromToken.symbol == toToken.symbol ||
          Number(fromAmount) > fromBalance
        }
        onClick={handleSwap}
        className="w-full bg-yellow-500 text-white font-medium py-2 px-4 rounded hover:bg-yellow-400 disabled:cursor-not-allowed cursor-pointer"
      >
        {isSwapping ? "Swapping..." : "Swap"}
      </button>
    </div>
  );
};
