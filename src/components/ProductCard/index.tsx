import classes from "./index.module.css";

interface Props {
  name: string;
}

export default function ProductCard({ name }: Props) {
  return <div className={classes.productCard}>{name}</div>;
}
