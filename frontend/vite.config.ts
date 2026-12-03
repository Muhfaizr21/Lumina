import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

/**
 * Rewrites barrel imports from `@phosphor-icons/react` to direct CSR icon modules
 * so Vite dev server and production builds never parse the 3,000-icon barrel index.
 */
function phosphorCsrSubpathPlugin(): Plugin {
  const importRegex =
    /import\s*\{([^}]+)\}\s*from\s*['"]@phosphor-icons\/react['"]\s*;?/g;

  return {
    name: 'lumina-phosphor-csr-subpath',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      if (
        id.includes('node_modules') ||
        !code.includes('@phosphor-icons/react')
      ) {
        return null;
      }

      let mutated = false;
      const transformed = code.replace(
        importRegex,
        (_full, specifiers: string) => {
          const lines: string[] = [];
          const parts = specifiers
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

          for (const part of parts) {
            if (part.startsWith('type ')) {
              lines.push(
                `import { ${part} } from '@phosphor-icons/react/dist/lib/types';`,
              );
              continue;
            }
            const [imported, local] = part.split(/\s+as\s+/).map((s) => s.trim());
            if (imported === 'Icon' || imported === 'IconProps') {
              lines.push(
                `import type { ${part} } from '@phosphor-icons/react/dist/lib/types';`,
              );
            } else if (local) {
              lines.push(
                `import { ${imported} as ${local} } from '@phosphor-icons/react/dist/csr/${imported}';`,
              );
            } else {
              lines.push(
                `import { ${imported} } from '@phosphor-icons/react/dist/csr/${imported}';`,
              );
            }
          }

          mutated = true;
          return lines.join('\n');
        },
      );

      return mutated ? { code: transformed, map: null } : null;
    },
  };
}

export default defineConfig({
  plugins: [phosphorCsrSubpathPlugin(), react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'react-is'],
  },
  optimizeDeps: {
    include: [
      'react',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'react-dom',
      'react-dom/client',
      'react-is',
      'motion/react',
      'sonner',
      'clsx',
      'tailwind-merge',
      'recharts',
      '@tanstack/react-table',
      '@dnd-kit/core',
      '@dnd-kit/sortable',
      '@dnd-kit/utilities',
      '@phosphor-icons/react',
    ],
  },
  build: {
    target: 'es2022',
    cssMinify: true,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('recharts') || id.includes('d3-')) {
            return 'vendor-charts';
          }
          if (id.includes('@tanstack/')) {
            return 'vendor-table';
          }
          if (id.includes('@dnd-kit/')) {
            return 'vendor-dnd';
          }
          if (id.includes('motion') || id.includes('framer-motion')) {
            return 'vendor-motion';
          }
          if (id.includes('@phosphor-icons/')) {
            return 'vendor-icons';
          }
          return 'vendor-core';
        },
      },
    },
  },
});
