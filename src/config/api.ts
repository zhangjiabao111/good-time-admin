// API 配置文件 - 管理不同环境下的后端服务地址

export interface ApiConfig {
  boss: string;
  payment: string;
  user: string;
  asset: string;
}

// 开发环境配置
const devConfig: ApiConfig = {
  boss: 'http://yuanshix.top:18083',
  payment: 'http://localhost:8081',
  user: 'http://localhost:8082',
  asset: 'http://localhost:8083',
};

// 测试环境配置
const testConfig: ApiConfig = {
  boss: 'http://test-boss.example.com',
  payment: 'http://test-payment.example.com',
  user: 'http://test-user.example.com',
  asset: 'http://test-asset.example.com',
};

// 生产环境配置
const prodConfig: ApiConfig = {
  boss: 'https://boss.yuanshix.top',
  payment: 'https://payment.yuanshix.top',
  user: 'https://user.yuanshix.top',
  asset: 'https://asset.yuanshix.top',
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
