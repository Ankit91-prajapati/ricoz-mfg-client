import { SignUp } from "@clerk/nextjs";
import AuthShell from "@/components/layout/AuthShell";
import { ricozClerkAppearance } from "@/lib/clerkAppearance";

export default function SignUpPage() {
  return (
    <AuthShell>
      <SignUp
        path="/sign-up"
        routing="path"
        signInUrl="/login"
        appearance={ricozClerkAppearance}
      />
    </AuthShell>
  );
}
