import Link from 'next/link';
import { PostList } from '@/components/site/post-list';
import { getBlogPosts } from '@/constants/blog';
import { Section } from './section';

/** The three newest posts. Left out entirely if the feeds can't be reached. */
export async function Writing() {
  const posts = await getBlogPosts();
  if (posts.length === 0) return null;

  return (
    <Section id='writing' heading='What I write about'>
      <PostList posts={posts.slice(0, 3)} headingLevel='h3' />
      <Link
        href='/blog'
        className='text-brand mt-4 inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline'
      >
        See all {posts.length} posts
      </Link>
    </Section>
  );
}
