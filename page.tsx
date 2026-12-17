import Link from "next/link";

const features = [
  ["Smart payment reminders", "Schedule messages before, on and after the due date."],
  ["Invoice management", "Create invoices and see what each customer still owes."],
  ["WhatsApp integration", "Send through the official WhatsApp Business API."],
  ["Customer management", "Keep contacts, invoices and payment history together."],
  ["Payment tracking", "Record full or part payments by M-Pesa, bank, cash or card."],
  ["Revenue analytics", "See what you collected and what is overdue."],
];
const steps = ["Add your customers", "Create and send invoices", "Schedule WhatsApp reminders", "Get paid and update the status"];
const plans: [string, number, string[]][] = [
  ["Starter", 5, ["Up to 30 active invoices", "Customer management", "Manual WhatsApp reminders", "Basic payment tracking"]],
  ["Business", 12, ["Up to 200 active invoices", "Automated reminders", "Customer management", "Payment reports", "WhatsApp integration"]],
  ["Pro", 25, ["Higher invoice limits", "Multiple staff accounts", "Advanced analytics", "Custom reminder schedules", "Priority support"]],
];
const wrap = "mx-auto max-w-5xl px-4";

export default function Home() {
  return (
    <>
      <header className={`${wrap} flex flex-wrap items-center gap-5 py-5`}>
        <b className="mr-auto text-xl text-blue-600">PayPing</b>
        <a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a>
        <Link href="/login">Log in</Link><Link href="/signup" className="btn">Get started</Link>
      </header>
      <main>
        <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2`}>
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Get paid faster. Without chasing customers.</h1>
            <p className="mt-5 text-lg text-gray-600">PayPing automates payment reminders, tracks invoices, and helps your business collect outstanding payments through WhatsApp.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/signup" className="btn">Start free</Link>
              <a href="#how" className="font-semibold text-blue-600">See how it works</a>
            </div>
          </div>
          <figure className="rounded-2xl bg-gray-900 p-5 text-white">
            <div className="grid grid-cols-2 gap-3">
              <p className="rounded-lg bg-white/10 p-3">Outstanding<b className="block text-xl">KES 84,500</b></p>
              <p className="rounded-lg bg-white/10 p-3">Collected<b className="block text-xl">KES 212,000</b></p>
            </div>
            <p className="mt-4 rounded-2xl rounded-tl-none bg-green-100 p-4 text-gray-900">Hello Amina, your payment of KES 4,500 for invoice INV-0042 is due today. Thank you!</p>
            <p className="mt-3 ml-auto w-fit rounded-full bg-green-600 px-4 py-1 text-sm">INV-0042 paid</p>
            <figcaption className="mt-4 text-sm text-gray-400">Example preview with sample figures</figcaption>
          </figure>
        </section>
        <section id="features" className={`${wrap} py-12`}>
          <h2 className="text-3xl font-bold">Features</h2>
          <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 md:grid-cols-3">
            {features.map(([t, d]) => <div key={t}><h3 className="font-bold">{t}</h3><p className="mt-1 text-gray-600">{d}</p></div>)}
          </div>
        </section>
        <section id="how" className={`${wrap} py-12`}>
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-6 text-lg">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>
        <section id="pricing" className={`${wrap} py-12`}>
          <h2 className="text-3xl font-bold">Pricing</h2>
          <p className="mt-2 text-gray-600">Every paid plan starts with a 7-day free trial. WhatsApp messaging charges are set by Meta and are not included in the subscription.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {plans.map(([name, price, list]) => (
              <article key={name} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="font-bold">{name}</h3>
                <p className="my-3 text-3xl font-extrabold">${price}<span className="text-base font-normal">/month</span></p>
                <ul className="mb-6 space-y-2 text-gray-600">{list.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/signup" className="btn mt-auto text-center">Start free</Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className={`${wrap} flex flex-wrap gap-5 border-t border-gray-200 py-8 text-sm`}>
        {[["about", "About"], ["contact", "Contact"], ["privacy", "Privacy Policy"], ["terms", "Terms of Service"], ["help", "Help Center"]].map(([h, t]) => <Link key={h} href={`/${h}`}>{t}</Link>)}
      </footer>
    </>
  );
}
