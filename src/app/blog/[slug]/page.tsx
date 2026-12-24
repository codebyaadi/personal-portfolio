import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/json-ld';
import { Footer } from '@/components/site/footer';
import { PostBody } from '@/components/site/post-body';
import { TextLink } from '@/components/ui/text-link';
import { getHostedPost, getHostedPosts } from '@/lib/posts';
import { postJsonLd } from '@/lib/structured-data';
import { formatDate } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

// Every post is known at build time; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getHostedPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getHostedPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ['Aditya Rajbhar'],
      siteName: 'Aditya Rajbhar — Portfolio',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@codebyaadi',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getHostedPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={postJsonLd(post)} />
      <main
        id='main-content'
        tabIndex={-1}
        className='container-page pt-6 pb-14 outline-none sm:pt-10'
      >
        <article className='mx-auto max-w-[44rem]'>
          <Link
            href='/blog'
            className='text-brand inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline'
          >
            All writing
          </Link>
          <h1 className='text-headline mt-4'>{post.title}</h1>
          <p className='text-muted text-lead mt-5'>{post.description}</p>
          <p className='text-muted mt-4 text-sm'>
            <time dateTime={post.date}>{formatDate(post.date)}</time>,{' '}
            {post.minutes} min read
          </p>
          <PostBody>{post.body}</PostBody>
          {post.medium ? (
            <p className='text-muted mt-12 border-t pt-6'>
              This post is also{' '}
              <TextLink
                href={post.medium}
                className='inline [&_svg]:ml-0.5 [&_svg]:inline'
              >
                on Medium
              </TextLink>
              , where you can leave a comment.
            </p>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
