import { GuestOnlyPage } from "@/components/auth/GuestOnlyPage";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <GuestOnlyPage>
      <main className="flex min-h-screen items-center justify-center p-4">
        <LoginForm />
      </main>
    </GuestOnlyPage>
  );
}
