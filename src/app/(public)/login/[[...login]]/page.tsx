import { SignIn } from "@clerk/nextjs";
import AuthShell from "@/components/layout/AuthShell";
import { ricozClerkAppearance } from "@/lib/clerkAppearance";

export default function LoginPage() {
  return (
    <AuthShell>
      <SignIn
        path="/login"
        routing="path"
        signUpUrl="/sign-up"
        appearance={ricozClerkAppearance}
      />
    </AuthShell>
  );
}
