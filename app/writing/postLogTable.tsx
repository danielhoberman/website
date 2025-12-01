// PostLogTable.tsx
'use client'; 

import Link from 'next/link';
import { useEffect, useState } from 'react'; // NEW: Import useState and useEffect

// NEW: Import the official Post type from your library file
// NOTE: You may need to adjust the path/alias if '@/lib/posts' is not correct.
import type { Post } from '@/lib/posts'; 

// We now use the imported Post type for the props:
interface PostLogTableProps {
    posts: Post[];
}

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
};

export default function PostLogTable({ posts }: PostLogTableProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    // 1. Initial Check and Observer Setup
    const updateTheme = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') as 'dark' | 'light' || 'dark';
        setTheme(currentTheme);
    };

    updateTheme(); // Initial set

    // Create a MutationObserver to watch for theme changes on the <html> element
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => observer.disconnect();
  }, []);
  
  // Note: PRIMARY_COLOR and ACCENT_COLOR constants are removed as we now use CSS variables.

  return (
    <div className="writing-log-container">
        {posts.length === 0 ? (
            <p className="empty-state">📡 No transmissions received yet. Awaiting contact...</p>
        ) : (
            <div className="writing-table-container">
                <table className="writing-table">
                    <thead>
                        <tr>
                            <th className="log-header writing-table-date">Signal Date</th>
                            <th className="log-header writing-table-category">Classification</th>
                            <th className="log-header writing-table-title">Briefing Title</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => (
                            <tr key={post.slug} className="log-row">
                                <td className="writing-table-date date-entry">
                                    <time dateTime={post.date}>
                                        {formatDate(post.date)}
                                    </time>
                                </td>
                                <td className="writing-table-category category-entry">
                                    <span className="category-tag">{post.category}</span>
                                </td>
                                <td className="writing-table-title title-entry">
                                    <Link href={`/writing/${post.slug}`} className="writing-link">
                                        {post.title}
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

      {/* --- Styled-JSX for Terminal Theme with Light Mode Override --- */}
      <style jsx global>{`
        /* --- 1. DARK THEME (Terminal / Default) --- */
        .writing-log-container {
            --primary-glow: #00ffc4;          /* Bright cyan for text/borders/glow */
            --accent-alert: #ff6b6b;          /* Red/Orange for alerts/active links */
            --background-base: #1a1a2e;       /* Dark space background */
            --text-color: var(--primary-glow);
            --header-text-color: white;
            --border-color: var(--primary-glow);
            --hover-background: rgba(0, 255, 196, 0.1);
            --hover-link-color: var(--accent-alert);
            --table-border-style: dashed;
            
            color: var(--text-color);
            font-family: 'monospace', 'Courier New', monospace;
            background-color: var(--background-base);
            padding: 20px;
            border: 2px solid var(--border-color);
            box-shadow: 0 0 15px rgba(0, 255, 196, 0.5); 
            border-radius: 8px;
        }

        /* --- 2. LIGHT THEME OVERRIDE (Paper Log) --- */
        [data-theme='light'] .writing-log-container {
            --primary-glow: #008060;          /* Dark Green/Teal for contrast */
            --accent-alert: #CC3333;          /* Darker Red */
            --background-base: #f7f7f7;       /* Very light off-white background */
            --text-color: var(--primary-glow);
            --header-text-color: #333;        /* Dark gray headers */
            --border-color: #999;             /* Subtler gray border */
            --hover-background: rgba(0, 128, 96, 0.08); /* Light green hover */
            --hover-link-color: var(--accent-alert);
            --table-border-style: solid;      /* Cleaner lines */

            color: var(--text-color);
            background-color: var(--background-base);
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); /* Subtle shadow for "paper lift" */
            border: 1px solid var(--border-color); /* Thinner border */
        }

        /* --- 3. COMMON STYLES (Using Variables) --- */

        .page-title {
            color: var(--header-text-color);
            text-shadow: 0 0 5px var(--primary-glow);
            border-bottom: 2px var(--table-border-style) var(--border-color);
            padding-bottom: 10px;
            margin-bottom: 20px;
            text-transform: uppercase;
        }

        .writing-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9em;
        }

        .log-header {
            text-align: left;
            padding: 10px 0;
            border-bottom: 1px var(--table-border-style) var(--primary-glow);
            font-weight: bold;
            color: var(--header-text-color);
            text-transform: uppercase;
        }
        
        .log-row {
            transition: background-color 0.3s, color 0.3s;
        }

        .log-row:hover {
            background-color: var(--hover-background);
            color: var(--hover-link-color);
        }
        
        .writing-table td {
            padding: 8px 0;
            border-bottom: 1px dotted var(--border-color);
            white-space: nowrap;
        }
        
        /* Link & Category Styling */
        .writing-link {
            color: var(--primary-glow);
            text-decoration: none;
            transition: color 0.2s;
        }
        
        .log-row:hover .writing-link {
            color: var(--hover-link-color);
        }

        .category-tag {
            background-color: rgba(255, 255, 255, 0.1); /* Default (Dark Mode) */
            color: var(--header-text-color); /* Use header color */
            padding: 2px 6px;
            border-radius: 3px;
            text-transform: uppercase;
            font-size: 0.8em;
        }
        
        /* Category Tag adjustment for Light Mode */
        [data-theme='light'] .category-tag {
            background-color: rgba(0, 0, 0, 0.1);
            color: var(--header-text-color);
        }

        /* Standard column widths remain unchanged */
        .writing-table-date { width: 15%; font-style: italic; }
        .writing-table-category { width: 15%; }
        .writing-table-title { width: 70%; }
      `}</style>
    </div>
  );
}