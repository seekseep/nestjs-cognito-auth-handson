import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/nestjs-cognito-auth-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/nestjs-cognito-auth-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          projectMarkers: ['ui', 'api'],
          os: {
            macos: { desc: 'Apple Silicon / Intel の Mac。ターミナルで進める' },
            windows: { desc: 'Windows 11。PowerShell 7 で進める' },
            linux: { desc: 'Ubuntu など。ふだんのシェルで進める（手順は apt で書いている）' },
          },
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'NestJS と Amazon Cognito で認証と認可',
      description: 'メモの REST API（NestJS）に、Amazon Cognito のサインインと、トークンの検証（認証）・持ち主とグループでの判定（認可）を足していくハンズオン',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'はじめに', link: '/' },
        // 章を足したらここに足す（章は固定。節は autogenerate が拾う）。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '01. 準備', items: [{ autogenerate: { directory: '01-setup' } }] },
        { label: '02. Hello World', items: [{ autogenerate: { directory: '02-hello-world' } }] },
        { label: '03. 設計する', items: [{ autogenerate: { directory: '03-design' } }] },
        { label: '04. 実装する', items: [{ autogenerate: { directory: '04-implementation' } }] },
        { label: '05. 認証する', items: [{ autogenerate: { directory: '05-authentication' } }] },
        { label: '06. 認可する', items: [{ autogenerate: { directory: '06-authorization' } }] },
        { label: '07. 整理する', items: [{ autogenerate: { directory: '07-refactor' } }] },
        { label: '08. 権限をどこで確かめるか', items: [{ autogenerate: { directory: '08-where-to-check' } }] },
      ],
    }),
  ],
});
