import { InputHTMLAttributes } from "react";
import { InputStyles } from "./styles";

export function Input({className, ...props}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={InputStyles({className})}
      {...props}
    />
  )
}