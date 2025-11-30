import { getAllPosts } from '@/lib/posts';
import PostList from '@/components/PostList';

export const metadata = {
  title: 'Blog',
  description: 'Blog posts and articles',
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="container">
      <h1 className="page-title">Blog</h1>
      <PostList posts={posts} />
    </div>
  );
}

