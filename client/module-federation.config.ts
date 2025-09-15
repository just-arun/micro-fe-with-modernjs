import { createModuleFederationConfig } from '@module-federation/modern-js';
export default createModuleFederationConfig({
  name: 'client',
  exposes: {
    "./Button": "./src/components/Button/button.tsx"
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});