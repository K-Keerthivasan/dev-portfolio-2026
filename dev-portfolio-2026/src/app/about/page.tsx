import AboutView from "./AboutView";
import GitHubActivity from "@/components/GitHubActivity";

// LEARNING NOTE: the About body is a client component (it opens the contact
// modal), and client components cannot fetch on the server. So this thin
// server page fetches the GitHub panel and hands it in as a prop.
export const revalidate = 3600;

export default function AboutPage() {
  return <AboutView github={<GitHubActivity />} />;
}
