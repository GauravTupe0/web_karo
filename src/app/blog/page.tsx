import { PageHero } from "@/components/ui/PageHero";
import { BlogClient } from "./BlogClient";

export const metadata = {
  title: "Blog & Tips — WebKaro",
  description:
    "Practical guides, real results, and honest advice for local Indian business owners who want more customers.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="📚 Free tips for local business owners"
        title={
          <>
            Grow Your Business <span className="grad">Online</span>
          </>
        }
        description="Practical guides, real results, and honest advice for local Indian business owners who want more customers."
      />
      <BlogClient />
    </>
  );
}
