import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams, useParams } from "react-router-dom";
import EmailStep from "./Steps/EmailStep";
import NewPasswordStep from "./Steps/NewPasswordStep";

const ResetPassword = ({ currentLang = "fa" }) => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const [userEmail, setUserEmail] = useState("");

  const resetValue = useMemo(() => {
    return (
      searchParams.get("resetValue") ||
      searchParams.get("token") ||
      token ||
      ""
    );
  }, [searchParams, token]);

  const urlEmail = searchParams.get("email") || searchParams.get("gmail") || "";
  const activeEmail = urlEmail || userEmail;
  const currentStep = resetValue ? 2 : 1;

  const handleGoToLogin = () => {
    navigate("/login", { replace: true });
  };

  const handleResetSuccess = () => {
    navigate("/login", {
      replace: true,
      state: { passwordResetSuccess: true },
    });
  };

  return (
    <>
      {currentStep === 1 && (
        <EmailStep
          email={activeEmail}
          setEmail={setUserEmail}
          onGoToLogin={handleGoToLogin}
          currentLang={currentLang}
        />
      )}

      {currentStep === 2 && (
        <NewPasswordStep
          email={activeEmail}
          resetValue={resetValue}
          onSuccess={handleResetSuccess}
          onGoToLogin={handleGoToLogin}
          currentLang={currentLang}
        />
      )}
    </>
  );
};

export default ResetPassword;
