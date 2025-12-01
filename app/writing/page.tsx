// WritingPage.tsx (Original file)
import { getAllPosts } from '@/lib/posts';
import PostLogTable from './postLogTable'; // <-- Import the new component

export const metadata = {
  title: 'Transmission Log', // Themed Title
  description: 'Mission Briefings, essays, and thoughts from the terminal.', // Themed Description
};

export default async function WritingPage() {
  // Data fetching remains on the Server
  const posts = await getAllPosts();

  return (
    <div className="container">
      <h1 className="page-title">Transmission Log</h1>
      
      {/* Render the Client Component with the data */}
      <PostLogTable posts={posts} />
    </div>
  );
}