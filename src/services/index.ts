// 导出所有服务模块
export { default as AdminService } from './admin';
export { default as NewApiService } from './api/newInterfaces';
export { default as MessageService } from './message';
export { default as UserService } from './user';

// 导出类型定义
export type { BackendPageParams, BackendPageResponse } from './user';

export type {
  Message,
  MessagePageResponse,
  MessageQueryParams,
  User,
} from './message';

export type {
  BatchUploadResponse,
  MessageDetailResponse,
} from './api/newInterfaces';
