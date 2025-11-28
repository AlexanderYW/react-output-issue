import { Config } from '@stencil/core';
import { reactOutputTarget } from '@stencil/react-output-target';

export const config: Config = {
  namespace: 'react-output-issue',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-hydrate-script',
      dir: 'dist/hydrate',
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
    reactOutputTarget({
      stencilPackageName: 'react-output-issue',
      outDir: './react-output/components',
      hydrateModule: 'react-output-issue/hydrate',
      clientModule: 'react-output-issue-pkg',
      esModules: true,
    })
  ],
  testing: {
    browserHeadless: "shell",
  },
};
