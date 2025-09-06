import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'agent',
  exposes: {
    './Routes': 'apps/agent/src/app/remote-entry/entry.routes.ts',
  },
};

export default config;
