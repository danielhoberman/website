import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { notFound } from 'next/navigation';
import InteractiveDemo from '@/components/InteractiveDemo';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Check if this post has an interactive demo
  const hasInteractiveDemo = post.content.includes('id="interactive-demo"');

  return (
    <div className="container">
      <article className="post">
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          <time dateTime={post.date} className="post-date">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </header>
        <div className="post-content-wrapper">
          {hasInteractiveDemo ? (
            <>
              {post.content.split('<div id="interactive-demo"></div>').map((part, index, array) => (
                <div key={index}>
                  <div
                    className="post-content"
                    dangerouslySetInnerHTML={{ __html: part }}
                  />
                  {index < array.length - 1 && <InteractiveDemo />}
                </div>
              ))}
            </>
          ) : (
            <div
              className="post-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          )}
        </div>
      </article>
    </div>
  );
}

