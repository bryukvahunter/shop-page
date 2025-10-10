import classes from "./index.module.css";

interface Props {
  errorMessage: string | number;
  handleBackHome: () => void;
}

export default function CustomErrorPage({
  errorMessage,
  handleBackHome,
}: Props) {
  return (
    <div className={classes.errorPage}>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{errorMessage}</i>
      </p>
      <button onClick={handleBackHome}>Back home</button>
    </div>
  );
}
