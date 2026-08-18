import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/80 to-primary items-center justify-center p-12">
        <div className="text-white max-w-md">
          <h1 className="text-4xl font-bold mb-4">RNI Platform</h1>
          <p className="text-lg opacity-90">
            India's leading real estate SaaS platform for professionals.
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="text-2xl font-bold text-primary mb-8 block lg:hidden">
            RNI Platform
          </Link>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
