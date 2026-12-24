import rehypeShiki from '@shikijs/rehype';
import type { Nodes } from 'hast';
import { toText } from 'hast-util-to-text';
import Image from 'next/image';
import Link from 'next/link';
import { MarkdownAsync } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { TextLink } from '@/components/ui/text-link';
import { imageSize } from '@/lib/image-size';

/** Renders a post's Markdown. All of it runs on the server. */
export function PostBody({ children }: { children: string }) {
  return (
    <div className='post'>
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [
            rehypeShiki,
            {
              // The high-contrast pair keeps code at the site's 7:1 text contrast.
              themes: {
                light: 'github-light-high-contrast',
                dark: 'github-dark-high-contrast',
              },
              defaultColor: false,
              // Comments are 6.1:1 as shipped.
              colorReplacements: {
                'github-light-high-contrast': { '#59636e': '#4b545d' },
              },
            },
          ],
        ]}
        components={{
          a: ({ href = '', children: label }) =>
            href.startsWith('/') || href.startsWith('#') ? (
              <Link href={href}>{label}</Link>
            ) : (
              <TextLink
                href={href}
                className='inline [&_svg]:ml-0.5 [&_svg]:inline'
              >
                {label}
              </TextLink>
            ),
          img: PostImage,
          // Markdown wraps images in a paragraph, which can't hold a figure.
          p: ({ node, children: content }) =>
            node?.children.some(
              (c) => c.type === 'element' && c.tagName === 'img'
            ) ? (
              <>{content}</>
            ) : (
              <p>{content}</p>
            ),
          // Wide tables scroll inside their own box, by keyboard too.
          table: ({ node, children: rows }) => (
            <section
              className='post-table'
              aria-label={`Table: ${headings(node).join(', ')}`}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets keyboards scroll it
              tabIndex={0}
            >
              <table>{rows}</table>
            </section>
          ),
        }}
      >
        {children}
      </MarkdownAsync>
    </div>
  );
}

/** The text of a table's header cells, which names it for screen readers. */
function headings(node?: Nodes): string[] {
  if (!node || !('children' in node)) return [];
  if (node.type === 'element' && node.tagName === 'th') return [toText(node)];
  return node.children.flatMap((child) => headings(child));
}

/** An image from public/, with its caption taken from the Markdown title. */
async function PostImage({
  src,
  alt = '',
  title,
}: {
  src?: string | Blob;
  alt?: string;
  title?: string;
}) {
  if (typeof src !== 'string') return null;
  const { width, height } = await imageSize(src);
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes='(min-width: 768px) 44rem, 100vw'
      />
      {title ? <figcaption>{title}</figcaption> : null}
    </figure>
  );
}
