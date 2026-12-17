"use client";
import Link from "next/link";
import { useFormStatus } from "react-dom";

export function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button className="btn w-full disabled:opacity-60" disabled={pending}>{pending ? "Please wait…" : label}</button>;
}
export default function AuthForm({ title, action, label, msg, email, password, links = [] }: {
  title: string; action: (f: FormData) => Promise<void>; label: string; msg?: string;
  email?: boolean; password?: boolean; links?: [string, string][];
}) {
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <p className="text-xl font-bold text-blue-600">PayPing</p>
      <h1 className="mt-6 mb-4 text-2xl font-bold">{title}</h1>
      {msg && <p role="status" className="mb-4 rounded-lg bg-blue-50 p-3 text-sm">{msg}</p>}
      <form action={action} className="space-y-4">
        {email && <label className="block">Email<input className="input mt-1" type="email" name="email" autoComplete="email" required /></label>}
        {password && <label className="block">Password<input className="input mt-1" type="password" name="password" minLength={8} required /></label>}
        <Submit label={label} />
      </form>
      {links.map(([href, text]) => <Link key={href} href={href} className="mt-3 block text-sm text-blue-600">{text}</Link>)}
    </main>
  );
}
