export const sessionChangeCookie = "__Host-companion-recording-context";

export function browserSessionChanged(expected: string) {
  const cookie = document.cookie.split("; ").find(entry => entry.startsWith(sessionChangeCookie + "="));
  return (cookie?.slice(sessionChangeCookie.length + 1) ?? "") !== expected;
}
