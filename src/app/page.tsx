import { redirect } from "next/navigation";

export default function Home() {
  // TODO: Check auth state — redirect to login or dashboard
  redirect("/login");
}
