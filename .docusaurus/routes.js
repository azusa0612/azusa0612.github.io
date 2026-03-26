import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/about/',
    component: ComponentCreator('/about/', '4fb'),
    exact: true
  },
  {
    path: '/blog/',
    component: ComponentCreator('/blog/', '931'),
    exact: true
  },
  {
    path: '/blog/2026/03/27/线性代数/',
    component: ComponentCreator('/blog/2026/03/27/线性代数/', '424'),
    exact: true
  },
  {
    path: '/blog/archive/',
    component: ComponentCreator('/blog/archive/', '1d9'),
    exact: true
  },
  {
    path: '/blog/authors/',
    component: ComponentCreator('/blog/authors/', '347'),
    exact: true
  },
  {
    path: '/blog/helloWorld/',
    component: ComponentCreator('/blog/helloWorld/', '4c4'),
    exact: true
  },
  {
    path: '/blog/tags/',
    component: ComponentCreator('/blog/tags/', 'e17'),
    exact: true
  },
  {
    path: '/blog/tags/math/',
    component: ComponentCreator('/blog/tags/math/', 'f3d'),
    exact: true
  },
  {
    path: '/blog/tags/reading/',
    component: ComponentCreator('/blog/tags/reading/', '8c9'),
    exact: true
  },
  {
    path: '/blog/tags/数学/',
    component: ComponentCreator('/blog/tags/数学/', 'd34'),
    exact: true
  },
  {
    path: '/blog/tags/线性代数/',
    component: ComponentCreator('/blog/tags/线性代数/', '1ff'),
    exact: true
  },
  {
    path: '/markdown-page/',
    component: ComponentCreator('/markdown-page/', '54d'),
    exact: true
  },
  {
    path: '/docs/',
    component: ComponentCreator('/docs/', '858'),
    routes: [
      {
        path: '/docs/',
        component: ComponentCreator('/docs/', '59f'),
        routes: [
          {
            path: '/docs/',
            component: ComponentCreator('/docs/', '4c4'),
            routes: [
              {
                path: '/docs/intro/',
                component: ComponentCreator('/docs/intro/', '0ad'),
                exact: true,
                sidebar: "notesSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
