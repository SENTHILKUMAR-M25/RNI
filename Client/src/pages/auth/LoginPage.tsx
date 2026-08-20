import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { login, clearError } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { ShieldCheck, BadgeCheck, Lock } from "lucide-react";
import toast from "react-hot-toast";

const trustPoints = [
  { icon: ShieldCheck, title: "RERA-Focused", desc: "Every project is matched against RERA records." },
  { icon: BadgeCheck, title: "Verified Professionals", desc: "Identity-checked builders, developers and agents." },
  { icon: Lock, title: "Secure Platform", desc: "Your account and leads are always protected." },
];

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }) as any);
    if (login.fulfilled.match(result)) {
      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-[#1F6FEB] via-[#1F6FEB]/90 to-[#49B51D] lg:flex lg:items-center lg:justify-center lg:p-12">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-[100px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#49B51D]/40 blur-[100px]" aria-hidden="true" />

        <div className="relative w-full max-w-md text-white">
          <div className="flex items-center gap-3">
            <Logo dark />
            <div className="leading-tight">
              <p className="text-lg font-extrabold tracking-tight">RNI</p>
              <p className="text-[11px] font-medium uppercase tracking-widest text-white/70">Realty Network India</p>
            </div>
          </div>

          <h1 className="mt-10 text-4xl font-extrabold leading-tight tracking-tight">
            India&apos;s Trusted Real Estate Network
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Sign in to manage your projects, track leads and grow your real estate business on RNI.
          </p>

          <ul className="mt-10 space-y-4">
            {trustPoints.map((point) => (
              <li key={point.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <point.icon size={18} />
                </span>
                <div>
                  <p className="font-semibold">{point.title}</p>
                  <p className="text-sm text-white/70">{point.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Logo />
            <div className="leading-tight">
              <p className="text-lg font-extrabold tracking-tight text-ink">RNI</p>
              <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Realty Network India</p>
            </div>
          </div>

          <Card className="rounded-2xl border-border shadow-card">
            <CardHeader className="space-y-1 pb-6 text-center">
              <CardTitle className="text-2xl font-bold text-ink dark:text-white">Welcome Back</CardTitle>
              <CardDescription>Sign in to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); dispatch(clearError()); }}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); dispatch(clearError()); }}
                    required
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button type="submit" className="w-full bg-[#1F6FEB] font-semibold shadow-soft hover:bg-[#1F6FEB]/90" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="font-semibold text-[#1F6FEB] hover:underline">Register</Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}