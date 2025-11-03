/**
 * API端点配置
 * 统一管理所有API接口地址
 */

// 基础API配置
export const API_CONFIG = {
  // 基础URL
  BASE_URL:
    process.env.NODE_ENV === 'production'
      ? 'https://api.yourdomain.com'
      : 'http://localhost:8080',

  // 请求超时时间
  TIMEOUT: 10000,

  // 重试次数
  RETRY_COUNT: 3,
};

// 消息管理相关API
export const MESSAGE_API = {
  // 消息CRUD
  QUERY_PAGE: '/message/query/page',
  DETAIL: '/message/detail',
  ADD: '/message/add',
  UPDATE: '/message/update',
  DELETE: '/message/delete',
  BATCH_DELETE: '/message/batch/delete',

  // 消息发送
  SEND: '/message/send',
  SEND_SYSTEM_MESSAGE: '/message/sendSystemMessage',
  BATCH_SEND: '/message/batch/send',

  // 消息统计
  STATS: '/message/stats',
  PUSH_HISTORY: '/message/push/history',

  // 消息模板
  TEMPLATES: '/message/templates',
  TEMPLATE_SAVE: '/message/template/save',
};

// 用户管理相关API
export const USER_API = {
  LIST: '/user/list',
  BACKEND_PAGE: '/user/backend/page',
  BATCH_UPLOAD: '/user/files/batch-upload',
  DETAIL: '/user/detail',
};

// 文件上传相关API
export const UPLOAD_API = {
  IMAGE: '/upload/image',
  FILE: '/upload/file',
  BATCH: '/upload/batch',
};

// 系统配置相关API
export const SYSTEM_API = {
  CONFIG: '/system/config',
  HEALTH: '/system/health',
  VERSION: '/system/version',
};

// 导出所有API配置
export const API_ENDPOINTS = {
  MESSAGE: MESSAGE_API,
  USER: USER_API,
  UPLOAD: UPLOAD_API,
  SYSTEM: SYSTEM_API,
};

// API响应状态码
export const API_STATUS = {
  SUCCESS: 200,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};

// 错误消息映射
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接失败，请检查网络设置',
  TIMEOUT_ERROR: '请求超时，请稍后重试',
  UNAUTHORIZED: '登录已过期，请重新登录',
  FORBIDDEN: '没有权限访问该资源',
  NOT_FOUND: '请求的资源不存在',
  SERVER_ERROR: '服务器内部错误，请稍后重试',
  UNKNOWN_ERROR: '未知错误，请稍后重试',
};

// 请求拦截器配置
export const REQUEST_CONFIG = {
  // 需要token的接口
  AUTH_REQUIRED: [
    ...Object.values(MESSAGE_API),
    ...Object.values(USER_API),
    ...Object.values(UPLOAD_API),
  ],

  // 不需要token的接口
  AUTH_NOT_REQUIRED: [SYSTEM_API.HEALTH, SYSTEM_API.VERSION],

  // 需要特殊处理的接口
  SPECIAL_HANDLING: {
    [UPLOAD_API.IMAGE]: {
      contentType: 'multipart/form-data',
      timeout: 30000,
    },
    [UPLOAD_API.BATCH]: {
      contentType: 'multipart/form-data',
      timeout: 60000,
    },
  },
};
