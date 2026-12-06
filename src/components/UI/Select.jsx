import React from "react";
import "./Select.css";

const Select = ({ value, onChange, options, defaultLabel }) => {
  return (
    <select className="custom-select" value={value} onChange={onChange}>
      {defaultLabel && <option value="all">{defaultLabel}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
