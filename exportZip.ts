import JSZip from 'jszip';
import { ASSIGNMENTS, AssignmentMeta } from '../data/assignmentCatalog';

function buildPackageJson(assignment: AssignmentMeta) {
  const deps: Record<string, string> = {
    react: '^19.0.1',
    'react-dom': '^19.0.1',
    ...assignment.extraDependencies,
  };

  const devDeps: Record<string, string> = {
    '@vitejs/plugin-react': '^4.3.4',
    vite: '^6.0.0',
  };

  if (assignment.usesTailwind) {
    deps['@tailwindcss/vite'] = '^4.1.0';
    devDeps.tailwindcss = '^4.1.0';
  }

  return JSON.stringify(
    {
      name: assignment.slug,
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview',
      },
      dependencies: deps,
      devDependencies: devDeps,
    },
    null,
    2
  );
}

function buildViteConfig(usesTailwind: boolean) {
  if (usesTailwind) {
    return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`;
  }
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`;
}

function buildIndexHtml(title: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;
}

function buildMainJsx(usesTailwind: boolean, entryImportName: string) {
  const cssImport = usesTailwind ? `import './index.css';\n` : '';
  return `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
${cssImport}import ${entryImportName} from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <${entryImportName} />
  </StrictMode>
);
`;
}

function buildReadme(assignment: AssignmentMeta) {
  return `# ${assignment.title}

${assignment.summary}

## Features & Requirements Covered
${assignment.requirements.map((r) => `- ${r}`).join('\n')}

## Run Locally
\`\`\`bash
npm install
npm run dev
\`\`\`
`;
}

async function addAssignmentToFolder(folder: JSZip, assignment: AssignmentMeta) {
  folder.file('package.json', buildPackageJson(assignment));
  folder.file('vite.config.js', buildViteConfig(assignment.usesTailwind));
  folder.file('index.html', buildIndexHtml(assignment.title));
  folder.file('README.md', buildReadme(assignment));
  folder.file(
    'src/main.jsx',
    buildMainJsx(assignment.usesTailwind, assignment.entryImportName)
  );

  if (assignment.usesTailwind) {
    folder.file('src/index.css', '@import "tailwindcss";\n');
  }

  assignment.files.forEach((f) => {
    folder.file(f.path, f.content);
  });

  // Include portrait assets used by Assignments 1 and 2
  await Promise.all(
    assignment.imageAssets.map(async (assetUrl) => {
      try {
        const res = await fetch(assetUrl);
        if (res.ok) {
          const blob = await res.blob();
          const relativePath = assetUrl.replace(/^\//, '');
          folder.file(`public/${relativePath}`, blob);
        }
      } catch {
        // Ignore asset fetch errors in restricted environments
      }
    })
  );
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadSingleAssignmentZip(assignment: AssignmentMeta) {
  const zip = new JSZip();
  const folder = zip.folder(assignment.folderName);
  if (folder) {
    await addAssignmentToFolder(folder, assignment);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, `${assignment.folderName}.zip`);
}

export async function downloadAllAssignmentsZip() {
  const zip = new JSZip();

  zip.file(
    'README.md',
    `# React Assignments 1 to 8 — Complete Project Bundle

Each folder contains a standalone Vite + React project ready to run:

1. \`cd Assignment_X_...\`
2. \`npm install\`
3. \`npm run dev\`
`
  );

  await Promise.all(
    ASSIGNMENTS.map(async (assignment) => {
      const folder = zip.folder(assignment.folderName);
      if (folder) {
        await addAssignmentToFolder(folder, assignment);
      }
    })
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, 'React_Assignments_1_to_8.zip');
}

export function downloadSingleTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, filename.split('/').pop() || 'file.jsx');
}
