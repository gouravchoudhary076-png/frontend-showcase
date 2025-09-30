import BlogHeader from "@/components/Blog/Header";
import BlogContent from "@/components/Blog/AllPosts";

export default function BlogPage() {
  return (
    <div className="bg-gray-100 font-sans">
      <BlogHeader />
      <BlogContent />
    </div>
  );
}
