import React from "react";
import "./index.styles.css";

type Option = {
  value: string;
  label: string;
};

type Props = {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

const Select: React.FC<Props> = ({ label, options, value, onChange }) => {
  return (
    <div className="select-wrapper">
      {label && <label className="select-label">{label}</label>}
      <select
        className="custom-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
