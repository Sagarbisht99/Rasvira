import { LoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <div className="admin-root">
      <div className="admin-login-screen">
        <div className="admin-login-card">
          <div className="admin-login-logo">
            <span className="admin-logo-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/rasvira-mark.png" alt="Rasvira" width={32} height={32} />
            </span>
            <span className="admin-login-title">Rasvira Admin</span>
            <span className="admin-login-sub">Sign in to manage your store</span>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
