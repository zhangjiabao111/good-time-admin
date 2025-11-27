// API 配置文件 - 管理不同环境下的后端服务地址

export interface ApiConfig {
  boss: string;
  payment: string;
  user: string;
  asset: string;
}

// 开发环境配置
const devConfig: ApiConfig = {
  boss: 'http://localhost:18085',
  payment: 'http://localhost:18085',
  user: 'http://localhost:18085',
  asset: 'http://localhost:18085',
};

// 测试环境配置
const testConfig: ApiConfig = {
  boss: 'http://localhost:18085',
  payment: 'http://localhost:18085',
  user: 'http://localhost:18085',
  asset: 'http://localhost:18085',
};

// 生产环境配置
const prodConfig: ApiConfig = {
  boss: 'http://localhost:18085',
  payment: 'http://localhost:18085',
  user: 'http://localhost:18085',
  asset: 'http://localhost:18085',
};

// 根据环境变量获取配置
const getApiConfig = (): ApiConfig => {
  const env = process.env.NODE_ENV || 'development';

  switch (env) {
    case 'production':
      return prodConfig;
    case 'test':
      return testConfig;
    case 'development':
    default:
      return devConfig;
  }
};

export const apiConfig = getApiConfig();

// 导出各个服务的配置
export const { boss, payment, user, asset } = apiConfig;
