import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    location: z.string(),
    connpassUrl: z.string().optional(),
    description: z.string(),
    thumbnail: z.string().optional(),
    photos: z.array(z.string()).optional(),
    tweets: z.array(z.string()).optional(),
    blogPosts: z.array(z.object({
      title: z.string(),
      url: z.string(),
      author: z.string(),
    })).optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    avatar: z.string().optional(),
    bio: z.string(),
    social: z.object({
      x: z.string().optional(),
      github: z.string().optional(),
      website: z.string().optional(),
    }).optional(),
    contributions: z.array(z.object({
      date: z.string(),
      description: z.string(),
      type: z.enum(['event', 'content', 'extension', 'milestone', 'partnership', 'other']).optional(),
      url: z.string().optional(),
    })).optional(),

    // 担当分野
    expertise: z.array(z.enum([
      'event-planning',
      'content-creation',
      'community-management',
      'extension-development',
      'translation',
      'design',
      'story-writing',
      'partnership',
    ])).optional(),

    // 主な実績
    achievements: z.array(z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.string().optional(),
      url: z.string().optional(),
    })).optional(),

    // Raycastジャーニー
    raycastJourney: z.object({
      startYear: z.string().optional(),
      trigger: z.string().optional(),
      favoriteExtensions: z.array(z.string()).optional(),
    }).optional(),

    // 表示順
    order: z.number().optional(),

    // トップページの紹介欄で使う項目
    handle: z.string().optional(),      // 役割の横に出す通称
    profileUrl: z.string().optional(),  // 「プロフィールを開く」の行き先（未指定なら social.x。どちらも無ければボタンを出さない）
    en: z.object({                      // 英語表示用の文言
      role: z.string().optional(),
      bio: z.string().optional(),
      highlight: z.string().optional(),
    }).optional(),
    draft: z.boolean().optional(),      // true ならトップページに出さない
  }),
});

export const collections = { events, team };
