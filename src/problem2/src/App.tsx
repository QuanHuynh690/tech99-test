// App.tsx
import { useEffect, useState } from "react";
import { SwapForm, type TokenRes } from "./components/swap-form/SwapForm";
import { getTokenLogo } from "./utilities/getTokenName";

function App() {
  const [tokenList, setTokenList] = useState([]);
  useEffect(() => {
    fetch("https://interview.switcheo.com/prices.json")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        const tokenList = data.map((item: TokenRes) => ({
          symbol: item.currency,
          price: item.price,
          logoURI: getTokenLogo(item.currency),
        }));

        setTokenList(tokenList);
      })
      .catch((err) => console.error("Failed to fetch tokens:", err));
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 flex items-baseline justify-center p-4 ml-auto mr-auto w-full">
      <SwapForm tokens={tokenList} />
    </div>
  );
}

export default App;
