import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import PostList from '@/components/PostList';

export const metadata = {
  title: 'Home',
  description: 'Personal website and blog',
};

export default async function Home() {
  const allPosts = await getAllPosts();
  const recentPosts = allPosts.slice(0, 3);

  return (
    <div className="container">
      <section className="intro">
        <h1 className="intro-title">Daniel Hoberman</h1>
        <p className="intro-description">
          Software Engineer II at Smartsheet. Building software and exploring technology.
        </p>
      </section>

      <section className="recent-posts">
        <h2 className="section-title">Recent Posts</h2>
        <PostList posts={recentPosts} />
        {allPosts.length > 3 && (
          <p className="more-link">
            <Link href="/blog">View all posts →</Link>
          </p>
        )}
      </section>
    </div>
  );
}
