import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://orga.casa',
  output: 'static',
  integrations: [
    starlight({
      title: 'acasa',
      description: 'The manual for people who use acasa.',
      disable404Route: true,
      customCss: ['./src/styles/global.css'],
      components: {
        Header: './src/components/starlight/Header.astro',
        Footer: './src/components/starlight/Footer.astro',
        PageTitle: './src/components/starlight/PageTitle.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/acasaorg/acasa-website/edit/main/',
      },
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'Overview', slug: 'docs' },
          ],
        },
        {
          label: 'Manual',
          items: [{ autogenerate: { directory: 'docs/manual' } }],
        },
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
