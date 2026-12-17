"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";

const val = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const back = (path: string, msg: string) => redirect(`${path}?msg=${encodeURIComponent(msg)}`);
const callback = () => `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`;

export async function signUp(f: FormData) {
  const sb = await db();
  const { data, error } = await sb.auth.signUp({
    email: val(f, "email"), password: String(f.get("password")),
    options: { emailRedirectTo: callback() },
  });
  if (error) back("/signup", error.message);
  if (!data.session) back("/login", "Check your email to confirm your account.");
  redirect("/onboarding");
}
export async function logIn(f: FormData) {
  const sb = await db();
  const { error } = await sb.auth.signInWithPassword({ email: val(f, "email"), password: String(f.get("password")) });
  if (error) back("/login", error.message);
  redirect("/dashboard");
}
export async function logOut() {
  await (await db()).auth.signOut();
  redirect("/login");
}
export async function forgot(f: FormData) {
  const sb = await db();
  const { error } = await sb.auth.resetPasswordForEmail(val(f, "email"), { redirectTo: `${callback()}?type=recovery` });
  back("/forgot-password", error ? error.message : "If that account exists, a reset link is on its way.");
}
export async function reset(f: FormData) {
  const sb = await db();
  const { error } = await sb.auth.updateUser({ password: String(f.get("password")) });
  if (error) back("/reset-password", error.message);
  redirect("/dashboard");
}
export async function onboard(f: FormData) {
  const sb = await db();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  let phone = val(f, "phone").replace(/[\s()-]/g, "");
  if (/^0[17]\d{8}$/.test(phone) && val(f, "country") === "Kenya") phone = "+254" + phone.slice(1);
  const required = ["business_name", "business_type", "owner", "email", "country"];
  if (required.some((k) => !val(f, k)) || !/^\+[1-9]\d{7,14}$/.test(phone))
    back("/onboarding", "Fill every field and use a valid phone number, such as +254712345678.");
  const currency = ["KES", "USD", "UGX", "TZS", "EUR", "GBP"].includes(val(f, "currency")) ? val(f, "currency") : "KES";
  const { error } = await sb.from("businesses").upsert({
    owner_id: user.id, business_name: val(f, "business_name"), business_type: val(f, "business_type"),
    email: val(f, "email"), country: val(f, "country"), phone, currency,
  }, { onConflict: "owner_id" });
  if (error) back("/onboarding", "Your business could not be saved. Try again.");
  await sb.from("profiles").update({ full_name: val(f, "owner") }).eq("id", user.id);
  redirect("/dashboard");
}
