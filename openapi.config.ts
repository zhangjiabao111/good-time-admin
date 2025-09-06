// 在根目录创建 openapi.config.ts
const { generateService } = require('@umijs/openapi');

const services = [
  {
    name: 'admin',
    schemaPath: 'http://127.0.0.1:4523/export/openapi/13?version=3.1',
    basePath: 'http://yuanshix.top:18083',
    namespace: 'BOSS',
  },
  {
    name: 'user',
    schemaPath: 'http://127.0.0.1:4523/export/openapi/14?version=3.1',
    basePath: 'http://yuanshix.top:18081',
    namespace: 'USER',
  },
];

services.forEach((service) => {
  generateService({
    requestLibPath: `import { request } from '@umijs/max';\nconst BASE_URL = '${service.basePath}';`,
    requestFunctionName: 'request',
    schemaPath: service.schemaPath,
    serversPath: './src/services',
    projectName: service.name,
    namespace: service.namespace,
    mock: false,
    generateType: true,
    generateHooks: true,
    // apiPrefix: "BASE_URL",
  });
});
