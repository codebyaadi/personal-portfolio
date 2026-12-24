import Link from 'next/link';
import { TextLink } from '@/components/ui/text-link';
import type { BlogPost } from '@/constants/blog';
import { formatDate } from '@/lib/utils';

/** Posts with their date and platform, used on the home page and /blog. */
export function PostList({
  posts,
  headingLevel: Heading,
}: {
  posts: BlogPost[];
  headingLevel: 'h2' | 'h3';
}) {
  return (
    <ul role='list' className='divide-y border-y'>
      {posts.map((post) => (
        <li
          key={post.url}
          className='grid gap-x-12 gap-y-2 py-6 md:grid-cols-[14rem_1fr]'
        >
          <p className='text-muted text-sm tabular-nums md:pt-1'>
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {formatDate(post.publishedAt)}
            </time>
            {post.platform ? `, ${post.platform}` : null}
          </p>
          <div>
            <Heading className='text-title'>
              {post.platform ? (
                <TextLink
                  href={post.url}
                  className='inline font-bold [&_svg]:ml-1 [&_svg]:inline'
                >
                  {post.title}
                </TextLink>
              ) : (
                <Link
                  href={post.url}
                  className='text-brand underline-offset-4 hover:underline'
                >
                  {post.title}
                </Link>
              )}
            </Heading>
            {post.subtitle ? (
              <p className='text-muted mt-1'>{post.subtitle}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
