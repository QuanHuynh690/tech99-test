import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import type { Token } from "../swap-form/SwapForm";

export interface SelectProps {
  tokenList: Token[];
  handleChangeToken: React.Dispatch<React.SetStateAction<Token | null>>;
  currentToken: Token | null;
}
export default function Select(props: SelectProps) {
  const { tokenList, currentToken, handleChangeToken } = props;
  return (
    <div className="w-52">
      <Menu>
        <MenuButton className="min-w-36 h-10 inline-flex items-center gap-2 rounded-md bg-gray-900 px-3 py-1.5 text-sm/6 font-semibold text-white focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700 justify-between">
          <div className="flex gap-2.5">
            {currentToken && (
              <img
                src={currentToken.logoURI}
                alt=""
                className="w-6 h-6 rounded-full"
              />
            )}
            {currentToken?.symbol || "Select token"}
          </div>
          <ChevronDownIcon className="size-4 fill-white" />
        </MenuButton>

        <MenuItems
          transition
          anchor="bottom end"
          className="custom-scroll w-36 origin-top-right rounded-xl border border-white/5 bg-gray-800 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
        >
          {tokenList.map((token, i) => (
            <MenuItem key={`${token.symbol}-${i}`}>
              <button
                className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                onClick={() => handleChangeToken(token)}
              >
                <img
                  src={token.logoURI}
                  alt={token.symbol}
                  className="w-6 h-6"
                />
                {token.symbol}
              </button>
            </MenuItem>
          ))}
        </MenuItems>
      </Menu>
    </div>
  );
}
