export type PublicEnvironment = "local" | "test" | "staging" | "production";

export function parsePublicEnvironment(value: string | undefined): PublicEnvironment {
  const candidate = value ?? "local";
  if (["local", "test", "staging", "production"].includes(candidate)) {
    return candidate as PublicEnvironment;
  }
  // Do not repeat unknown configuration values in the error message.
  throw new Error("NEXT_PUBLIC_APP_ENV must name an approved environment");
}
