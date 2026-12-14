import type { Metadata } from "next";
import Image from "next/image";
import { login } from "@/app/admin/actions";
import { Input } from "@/components/fields";
import { Form } from "@/components/Form";

export const metadata: Metadata = { title: "Admin login", robots: { index: false } };

export default function Login() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-navy-50 px-4">
      <div className="card w-full max-w-sm">
        <Image src="/logo-mark.png" alt="" width={80} height={46} className="mx-auto" />
        <h1 className="mt-4 text-center text-2xl font-semibold">IIARE Admin</h1>
        <div className="mt-6">
          <Form action={login} submit="Sign in" success={<p>Signing in…</p>}>
            <Input label="Email" name="email" type="email" required wide autoComplete="username" />
            <Input label="Password" name="password" type="password" required wide autoComplete="current-password" />
          </Form>
        </div>
      </div>
    </div>
  );
}
