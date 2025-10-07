import type { ReactNode } from "react";
import classes from "./index.module.css";

interface Props {
  children: ReactNode;
}

export default function MyButton({ children }: Props) {
  return (
    <button type="button" className={classes.button}>
      {children}
    </button>
  );
}
