import { personal } from '@/constants';
import { ogCard, ogContentType, ogSize } from '@/lib/og-card';
import { getHostedPost, getHostedPosts } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getHostedPosts()).map(({ slug }) => ({ slug }));
}

/** Gives each image its post's title as alt text. The id ends its address. */
export async function generateImageMetadata({ params }: Props) {
  const post = await getHostedPost((await params).slug);
  return [
    {
      id: 'cover',
      alt: `${post?.title}, by ${personal.name}`,
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

export default async function PostImage({ params }: Props) {
  const post = await getHostedPost((await params).slug);
  return ogCard({
    lines: [post?.title ?? personal.name],
    fontSize: 60,
    left: personal.name,
    right: 'codebyaadi.com/blog',
  });
}
