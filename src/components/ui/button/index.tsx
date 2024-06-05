import { ButtonHTMLAttributes } from "react"
import { ButtonStyles } from "./styles"

export function Button({className, ...props}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button 
    className={ButtonStyles({className})} 
    {...props}
  />
}