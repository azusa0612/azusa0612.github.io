import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const config: Config = {
  title: 'Azusa Notes',
  tagline: 'Mathematics, computing, and working notes',
  favicon: 'img/favicon.ico',

  // 部署位置
  url: 'https://azusa0612.github.io',
  baseUrl: '/',

  // GitHub Actions 部署时其实不是必须，但留着也无妨
  organizationName: 'azusa0612',
  projectName: 'azusa0612.github.io',
  deploymentBranch: 'gh-pages',

  trailingSlash: true,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          breadcrumbs: true,
          editUrl:
            'https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_GITHUB_USERNAME>.github.io/edit/main/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: {
          path: 'blog',
          routeBasePath: 'blog',
          blogTitle: 'Blog',
          blogDescription: 'Posts, notes, and revisions',
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: true,
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          editUrl:
            'https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_GITHUB_USERNAME>.github.io/edit/main/',
        },
        pages: {
          editUrl:
            'https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_GITHUB_USERNAME>.github.io/edit/main/',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Azusa',
      items: [
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/docs/intro', label: 'Notes', position: 'left' },
        { to: '/about', label: 'About', position: 'right' },
        { to: '/now', label: 'Now', position: 'right' },
        {
          href: 'https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_GITHUB_USERNAME>.github.io',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Content',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'Notes', to: '/docs/intro' },
          ],
        },
        {
          title: 'Elsewhere',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_GITHUB_USERNAME>.github.io',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Azusa`,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    metadata: [
      { name: 'keywords', content: 'mathematics, computer science, notes, blog' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  },
};

export default config;
