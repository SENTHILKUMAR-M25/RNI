import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { register } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { ShieldCheck, BadgeCheck, TrendingUp } from "lucide-react";
import toast from "react-hot-toast";

const roles = [
  { value: "BUILDER", label: "Builder" },
  { value: "DEVELOPER", label: "Developer" },
  { value: "PROMOTER", label: "Promoter" },
  { value: "REAL_ESTATE_AGENT", label: "Real Estate Agent" },
  { value: "SALES_EXECUTIVE", label: "Sales Executive" },
  { value: "MARKETING_EXECUTIVE", label: "Marketing Executive" },
];

const trustPoints = [
  { icon: BadgeCheck, title: "Verified Network", desc: "Join identity-checked builders, developers and agents." },
  { icon: ShieldCheck, title: "RERA-Focused", desc: "Publish projects that buyers can trust from day one." },
  { icon: TrendingUp, title: "Grow Faster", desc: "CRM, analytics and direct lead routing built for professionals." },
];

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state: RootState) => state.auth);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "", role: "BUILDER",
  });

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    const result = await dispatch(register({
      firstName: form.firstName, lastName: form.lastName, email: form.email,
      phone: form.phone || undefined, password: form.password, role: form.role,
    }) as any);
    if (register.fulfilled.match(result)) {
      toast.success("Registration successful! Please wait for admin approval.");
      navigate("/login");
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
            Build Your Real Estate Business on RNI
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Create your professional account and start publishing projects, receiving leads and closing deals.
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
              <CardTitle className="text-2xl font-bold text-ink dark:text-white">Create Account</CardTitle>
              <CardDescription>Register as a real estate professional</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input value={form.firstName} onChange={(e) => update("firstName", e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input value={form.lastName} onChange={(e) => update("lastName", e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Phone (Optional)</Label>
                  <Input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <select
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={form.role}
                    onChange={(e) => update("role", e.target.value)}
                  >
                    {roles.map((r) => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Confirm Password</Label>
                  <Input type="password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} required />
                </div>
                <Button type="submit" className="w-full bg-[#1F6FEB] font-semibold shadow-soft hover:bg-[#1F6FEB]/90" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Create Account"}
                </Button>
              </form>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-[#1F6FEB] hover:underline">Sign In</Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}