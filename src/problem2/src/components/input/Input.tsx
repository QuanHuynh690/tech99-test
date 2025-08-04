import { useState } from "react";

interface AmountInputProps {
  value: string;
  onChange?: (value: string) => void;
  balance: number;
  placeholder?: string;
  disabled?: boolean;
}

export default function AmountInput({
  value,
  onChange,
  balance,
  placeholder = "0.0",
  disabled,
}: AmountInputProps) {
  const [error, setError] = useState("");

  const validateAmount = (val: string) => {
    if (!val) return "Amount is required";
    if (isNaN(Number(val))) return "Must be a valid number";
    if (Number(val) <= 0) return "Must be greater than zero";
    if (Number(val) > balance) return "Insufficient balance";
    return "";
  };

  const handleBlur = () => {
    setError(validateAmount(value));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
    if (error) setError("");
  };

  return (
    <div className="w-full">
      <input
        type="number"
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={`w-full h-10 p-2 font-semibold focus-visible:outline-0 text-right text-xl ${
          error ? "text-red-500" : "text-gray-500"
        }`}
        disabled={disabled}
      />
      {error && <p className="text-red-500 text-xs text-right">{error}</p>}
    </div>
  );
}
