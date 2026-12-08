import readingTime from 'reading-time';
import parseFrontMatter from 'front-matter';
import markdownBySlug from './posts.generated.json';
import type { Post } from '../types/post';

type PostMarkdownAttributes = {
  title: string;
  date: string;
  shortDesc: string;
  featuredImage: string;
};

export async function getPosts(): Promise<Post[]> {
  const posts = Object.entries(markdownBySlug).map(([slug, markdown]) => {
    const {
      attributes,
      body,
    } = parseFrontMatter<PostMarkdownAttributes>(markdown);

    const reading = readingTime(body);

    return {
      slug,
      title: attributes.title,
      date: attributes.date,
      readingTime: reading.minutes,
      description: attributes.shortDesc
    };
  });

  return posts.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}
