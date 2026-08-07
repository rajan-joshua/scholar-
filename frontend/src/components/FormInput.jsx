import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const FormInput = ({
  id,
  label,
  type = "text",
  icon: Icon,
  error,
  showToggle = false,
  ...props
}) => {
  const [visible, setVisible] = useState(false);
  const resolvedType = showToggle ? (visible ? "text" : "password") : type;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5"
      >
        {label}
      </label>
      <div
        className={`relative flex items-center rounded-xl border bg-white/70 dark:bg-white/5 backdrop-blur-sm transition-colors duration-200 ${
          error
            ? "border-red-400 focus-within:ring-2 focus-within:ring-red-400/40"
            : "border-gray-200 dark:border-white/10 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25"
        }`}
      >
        {Icon && (
          <Icon className="w-4 h-4 text-gray-400 dark:text-gray-500 ml-3.5 shrink-0" />
        )}
        <input
          id={id}
          type={resolvedType}
          className="w-full bg-transparent outline-none text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 px-3.5 py-3"
          {...props}
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            tabIndex={-1}
            aria-label={visible ? "Hide password" : "Show password"}
            className="mr-3.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            {visible ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default FormInput;
