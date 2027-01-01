import type { Config } from 'jest';
import { pathsToModuleNameMapper } from 'ts-jest';
import presets from 'jest-preset-angular/presets/index.js';

import base from './tsconfig.base.json' with { type: 'json' };
const moduleNameMapper = pathsToModuleNameMapper(base.compilerOptions.paths, {
  prefix: '<rootDir>/',
});

export default {
  projects: [
    {
      displayName: 'web',
      roots: ['<rootDir>/apps/rosecreek-web', '<rootDir>/libs'],
      ...presets.createCjsPreset({ tsconfig: '<rootDir>/tsconfig.spec.json' }),
      transformIgnorePatterns: ['/node_modules/'],
      setupFilesAfterEnv: ['<rootDir>/apps/rosecreek-web/src/test-setup.ts'],
      moduleNameMapper,
    },
    {
      displayName: 'api',
      roots: ['<rootDir>/apps/rosecreek-api'],
      testEnvironment: 'node',
      transform: {
        '^.+\\.ts$': [
          'ts-jest',
          { tsconfig: '<rootDir>/apps/rosecreek-api/tsconfig.spec.json' },
        ],
      },
      moduleNameMapper,
    },
  ],
} satisfies Config;
