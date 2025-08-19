import { StylesConfig } from "react-select";

interface OptionType {
  value: string;
  label: string;
}

export const reactSelectCustomStyles: StylesConfig<OptionType, false> = {
  control: (provided, state) => ({
    ...provided,
    borderColor: state.isFocused ? "#2597a7" : "#d1d5db",
    boxShadow: "none",
    "&:hover": {
      borderColor: state.isFocused ? "#2597a7" : "#d1d5db",
    },
    minHeight: 33,
  }),

  indicatorsContainer: (provided) => ({
    ...provided,
    height: 33,
  }),

  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#2597a7"
      : state.isFocused
      ? "#e6f7f5"
      : "#fff",
    cursor: "pointer",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),
};
