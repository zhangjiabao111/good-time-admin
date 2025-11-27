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
    // 主业务服务
    '/boss': {
      target: 'http://115.190.230.219:18085',
      changeOrigin: true,
    // },
    // // 用户服务
    // '/user': {
    //   target: 'http://yuanshix.top:18082',
    //   changeOrigin: true,
    // },
    // // 消息服务
    // '/message': {
    //   target: 'http://yuanshix.top:18082',
    //   changeOrigin: true,
    // },
    // // 线下活动相关接口
    // '/bossOfflineEvent': {
    //   target: 'http://yuanshix.top:18083',
    //   changeOrigin: true,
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
