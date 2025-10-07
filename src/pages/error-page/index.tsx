import {
  isRouteErrorResponse,
  useNavigate,
  useRouteError,
} from "react-router-dom";

import { ROUTES } from "../../shared/router";
import CustomErrorPage from "./ui/error-page";

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate(ROUTES.HOME);
  };

  let errorMessage: string | number;

  if (isRouteErrorResponse(error)) {
    errorMessage = error.status || error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    errorMessage = "unknown error";
  }

  return (
    <>
      <CustomErrorPage
        handleBackHome={handleBackHome}
        errorMessage={errorMessage}
      />
    </>
  );
}
