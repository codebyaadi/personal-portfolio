import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/site/footer';
import { PostList } from '@/components/site/post-list';
import { JsonLd } from '@/components/json-ld';
import { type BlogPost, getBlogPosts } from '@/constants/blog';
import { blogJsonLd } from '@/lib/structured-data';

const description =
  'Notes on AI, backend systems and the web — by Aditya Rajbhar.';

export const metadata: Metadata = {
  title: 'Writing',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    title: 'Writing · Aditya Rajbhar',
    description,
    siteName: 'Aditya Rajbhar — Portfolio',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@codebyaadi',
    title: 'Writing · Aditya Rajbhar',
    description,
  },
};

export const revalidate = 3600;

export default async function BlogPage() {
  const posts: BlogPost[] = await getBlogPosts();

  return (
    <>
      <JsonLd data={blogJsonLd(posts)} />
      <main
        id='main-content'
        tabIndex={-1}
        className='container-page min-h-[70dvh] pt-10 pb-20 outline-none sm:pt-16'
      >
        <h1 className='text-display'>Writing</h1>
        <p className='text-muted text-lead mt-6 max-w-prose'>
          Notes on AI, backend systems and the web.
        </p>

        {posts.length === 0 ? (
          <p className='mt-12'>
            Nothing published yet.{' '}
            <Link
              href='/#projects'
              className='text-brand font-semibold underline-offset-4 hover:underline'
            >
              See my work instead
            </Link>
          </p>
        ) : (
          <div className='mt-12'>
            <PostList posts={posts} headingLevel='h2' />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
