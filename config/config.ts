import { defineConfig } from '@umijs/max';
import routes from './routes';

export default defineConfig({
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '缘拾管理系统',
  },
  routes,
  npmClient: 'pnpm',
  styledComponents: {},
  mock: {},
  proxy: {
    '/api': {
      target: 'http://115.190.230.219:18085',
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
  },
  antd: {
    // 主题配置 - 只保留颜色
    theme: {
      token: {
        // 主色调
        colorPrimary: '#8B5CF6',
        colorPrimaryHover: '#7C3AED',
        colorPrimaryActive: '#6D28D9',

        // 功能色
        colorSuccess: '#10B981',
        colorWarning: '#F59E0B',
        colorError: '#EF4444',
        colorInfo: '#3B82F6',
      },
    },
  },
});
