import AuthCard from "@/components/auth/AuthCard";
import FirebaseAuthForm from "@/components/auth/FirebaseAuthForm";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function ClientLoginPage() {
  return (
    <AuthCard
      title="Sign in"
      subtitle="Access your account and manage your requests."
      footer={
        <div className="flex items-center justify-between text-sm">
          <p className="text-xs text-slate-500">Need an account? Sign in with Google.</p>
          <Link className="font-semibold text-slate-700 hover:text-brand-700" href="/">
            Back to site
          </Link>
        </div>
      }
    >
      <FirebaseAuthForm mode="signin" audience="client" />
    </AuthCard>
  );
}
