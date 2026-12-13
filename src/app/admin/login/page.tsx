import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-2 text-2xl font-semibold">Log in to edit your site</h1>
        <p className="mb-6 mt-2 text-sm text-muted">Only the site owner can sign in.</p>
        <LoginForm />
      </div>
    </div>
  );
}
