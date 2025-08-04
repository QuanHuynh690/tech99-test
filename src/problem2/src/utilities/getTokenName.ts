const logoNameMap: Record<string, string> = {
  STEVMOS: "stEVMOS",
  RATOM: "rATOM",
  STOSMO: "stOSMO",
  STATOM: "stATOM",
  STLUNA: "stLUNA",
};

export function getTokenLogo(symbol: string) {
  const fileName = logoNameMap[symbol] || symbol;
  return `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${fileName}.svg`;
}
