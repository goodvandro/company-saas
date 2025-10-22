import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { Main } from "@/components/layout/main";
import { OnboardingForm } from "./components/onboarding-form";

export function Onboarding() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    // Navigate to dashboard or success page after onboarding
    navigate({ to: "/" });
  };

  return (
    <>
      <Header>
        <div className="flex items-center justify-between w-full">
          <h1 className="text-2xl font-bold">Company Onboarding</h1>
        </div>
      </Header>

      <Main className="flex flex-1 flex-col gap-6 p-4 md:p-8">
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Welcome!</h2>
            <p className="text-muted-foreground mt-2">
              Let's set up your company account in just a few steps
            </p>
          </div>

          <OnboardingForm onSuccess={handleSuccess} />
        </div>
      </Main>
    </>
  );
}
