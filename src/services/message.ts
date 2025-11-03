import { MESSAGE_API, UPLOAD_API, USER_API } from '@/config/apiEndpoints';
import { request } from '@umijs/max';

// 消息数据类型
export interface Message {
  id?: number;
  title: string;
  content: string;
  type: 'text' | 'image' | 'mixed' | 'activity';
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  targetUsers?: number[];
  targetType: 'all' | 'specific' | 'multiple';
  status: 'draft' | 'sent' | 'sending' | 'failed';
  sendTime?: string;
  createTime?: string;
  updateTime?: string;
  senderId?: number;
  senderName?: string;
}

// 用户数据类型
export interface User {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
}

// 分页查询参数
export interface MessageQueryParams {
  current?: number;
  pageSize?: number;
  title?: string;
  type?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  senderName?: string;
}

// 分页查询响应
export interface MessagePageResponse {
  data: Message[];
  total: number;
  current: number;
  pageSize: number;
}

// 消息服务类
export class MessageService {
  // 分页查询消息
  static async queryMessagePage(
    params: MessageQueryParams,
  ): Promise<MessagePageResponse> {
    try {
      const response = await request(MESSAGE_API.QUERY_PAGE, {
        method: 'POST',
        data: params,
      });

      // 统一处理响应格式
      if (response.code === 200 || response.code === 0) {
        return {
          data: response.data?.records || response.data?.list || [],
          total: response.data?.total || 0,
          current: params.current || 1,
          pageSize: params.pageSize || 10,
        };
      } else {
        throw new Error(response.msg || '查询消息列表失败');
      }
    } catch (error) {
      console.error('查询消息列表失败:', error);
      throw error;
    }
  }

  // 获取消息详情 (使用查询参数)
  static async getMessageDetail(id: number): Promise<Message> {
    try {
      const response = await request(MESSAGE_API.DETAIL, {
        method: 'GET',
        params: { id: String(id) },
      });

      if (response.code === 200 || response.code === 0) {
        return response.data;
      } else {
        throw new Error(response.msg || '获取消息详情失败');
      }
    } catch (error) {
      console.error('获取消息详情失败:', error);
      throw error;
    }
  }

  // 新增消息
  static async addMessage(data: Partial<Message>): Promise<{ id: number }> {
    try {
      const response = await request(MESSAGE_API.ADD, {
        method: 'POST',
        data,
      });

      if (response.code === 200 || response.code === 0) {
        return { id: response.data?.id || response.data };
      } else {
        throw new Error(response.msg || '新增消息失败');
      }
    } catch (error) {
      console.error('新增消息失败:', error);
      throw error;
    }
  }

  // 更新消息
  static async updateMessage(data: Partial<Message>): Promise<void> {
    try {
      const response = await request(MESSAGE_API.UPDATE, {
        method: 'POST',
        data,
      });

      if (response.code !== 200 && response.code !== 0) {
        throw new Error(response.msg || '更新消息失败');
      }
    } catch (error) {
      console.error('更新消息失败:', error);
      throw error;
    }
  }

  // 删除消息
  static async deleteMessage(id: number): Promise<void> {
    try {
      const response = await request(MESSAGE_API.DELETE, {
        method: 'POST',
        data: { id },
      });

      if (response.code !== 200 && response.code !== 0) {
        throw new Error(response.msg || '删除消息失败');
      }
    } catch (error) {
      console.error('删除消息失败:', error);
      throw error;
    }
  }

  // 发送消息（原有接口，保持兼容）
  static async sendMessage(data: {
    id: number;
    targetUsers?: number[];
    targetType: 'all' | 'specific' | 'multiple';
  }): Promise<void> {
    try {
      const response = await request(MESSAGE_API.SEND, {
        method: 'POST',
        data,
      });

      if (response.code !== 200 && response.code !== 0) {
        throw new Error(response.msg || '发送消息失败');
      }
    } catch (error) {
      console.error('发送消息失败:', error);
      throw error;
    }
  }

  // 发送系统消息（OpenIM 底层接口）
  static async sendSystemMessage(data: {
    sendID?: string;
    recvID?: string;
    groupID?: string;
    senderNickname?: string;
    senderFaceURL?: string;
    senderPlatformID?: number;
    content?: string;
    contentType?: number;
    sessionType?: number;
    isOnlineOnly?: boolean;
    notOfflinePush?: boolean;
    sendTime?: number;
    offlinePushInfo?: {
      title?: string;
      desc?: string;
      ex?: string;
      iOSPushSound?: string;
      iOSBadgeCount?: boolean;
    };
    ex?: string;
  }): Promise<void> {
    try {
      const response = await request(MESSAGE_API.SEND_SYSTEM_MESSAGE, {
        method: 'POST',
        data,
      });

      if (response.code !== 200 && response.code !== 0) {
        throw new Error(response.msg || '发送系统消息失败');
      }
    } catch (error) {
      console.error('发送系统消息失败:', error);
      throw error;
    }
  }

  // 获取用户列表
  static async getUserList(params?: {
    current?: number;
    pageSize?: number;
    keyword?: string;
  }): Promise<{ data: User[]; total: number }> {
    try {
      const response = await request(USER_API.LIST, {
        method: 'GET',
        params,
      });

      if (response.code === 200 || response.code === 0) {
        return {
          data:
            response.data?.records ||
            response.data?.list ||
            response.data ||
            [],
          total: response.data?.total || 0,
        };
      } else {
        throw new Error(response.msg || '获取用户列表失败');
      }
    } catch (error) {
      console.error('获取用户列表失败:', error);
      throw error;
    }
  }

  // 上传图片
  static async uploadImage(file: File): Promise<{ url: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await request(UPLOAD_API.IMAGE, {
        method: 'POST',
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.code === 200 || response.code === 0) {
        return { url: response.data?.url || response.data };
      } else {
        throw new Error(response.msg || '图片上传失败');
      }
    } catch (error) {
      console.error('图片上传失败:', error);
      throw error;
    }
  }
}

export default MessageService;
