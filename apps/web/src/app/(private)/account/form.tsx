"use client";

import { startTransition, useActionState, useRef, type ReactNode } from "react";
import { accountCopy, type AccountLocale } from "@/lib/account-copy";
import { saveAccount, type Feedback, type Operation } from "./actions";

const initial: Feedback = { message: null, ok: false };

export function AccountForm({ operation, id = "", label, locale, children }: {
  operation: Operation;
  id?: string;
  label: string;
  locale: AccountLocale;
  children?: ReactNode;
}) {
  const [feedback, action, pending] = useActionState(saveAccount.bind(null, operation, id), initial);
  const createRequest = useRef<{ name: string; key: string } | null>(null);
  const copy = accountCopy(locale);
  return (
    <form action={action} className="grid gap-3" aria-busy={pending} onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      if (operation === "create") {
        const name = String(data.get("name") ?? "").trim();
        if (createRequest.current?.name !== name) createRequest.current = { name, key: crypto.randomUUID() };
        data.set("creationKey", createRequest.current.key);
      }
      startTransition(() => action(data));
    }}>
      {children}
      <button type="submit" className={operation === "select" ? "account-secondary" : "account-button"} disabled={pending}>
        {pending ? copy.saving : label}
      </button>
      {feedback.message && <p role={feedback.ok ? "status" : "alert"} className={feedback.ok ? "text-sm text-emerald-800" : "text-sm text-red-800"}>{copy[feedback.message]}</p>}
    </form>
  );
}
