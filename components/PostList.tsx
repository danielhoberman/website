import Link from 'next/link';
import { Post } from '@/lib/posts';

interface PostListProps {
  posts: Post[];
  limit?: number;
}

export default function PostList({ posts, limit }: PostListProps) {
  const displayPosts = limit ? posts.slice(0, limit) : posts;

  if (displayPosts.length === 0) {
    return <p className="empty-state">No posts yet.</p>;
  }

  return (
    <ul className="post-list">
      {displayPosts.map((post) => (
        <li key={post.slug} className="post-item">
          <Link href={`/blog/${post.slug}`} className="post-link">
            <h3 className="post-title">{post.title}</h3>
            <p className="post-meta">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </p>
            {post.summary && <p className="post-summary">{post.summary}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

