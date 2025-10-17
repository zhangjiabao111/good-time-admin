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
    return request('/message/query/page', {
      method: 'POST',
      data: params,
    });
  }

  // 获取消息详情
  static async getMessageDetail(id: number): Promise<Message> {
    return request(`/message/detail/${id}`, {
      method: 'GET',
    });
  }

  // 获取消息详情 (新接口)
  static async getMessageDetailNew(id: number): Promise<Message> {
    return request('/message/detail', {
      method: 'GET',
      params: { id },
    });
  }

  // 新增消息
  static async addMessage(data: Partial<Message>): Promise<{ id: number }> {
    return request('/message/add', {
      method: 'POST',
      data,
    });
  }

  // 更新消息
  static async updateMessage(data: Partial<Message>): Promise<void> {
    return request('/message/update', {
      method: 'POST',
      data,
    });
  }

  // 删除消息
  static async deleteMessage(id: number): Promise<void> {
    return request('/message/delete', {
      method: 'POST',
      data: { id },
    });
  }

  // 发送消息
  static async sendMessage(data: {
    id: number;
    targetUsers?: number[];
    targetType: 'all' | 'specific' | 'multiple';
  }): Promise<void> {
    return request('/message/send', {
      method: 'POST',
      data,
    });
  }

  // 获取用户列表
  static async getUserList(params?: {
    current?: number;
    pageSize?: number;
    keyword?: string;
  }): Promise<{ data: User[]; total: number }> {
    return request('/user/list', {
      method: 'GET',
      params,
    });
  }

  // 上传图片
  static async uploadImage(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return request('/upload/image', {
      method: 'POST',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  // 批量发送消息
  static async batchSendMessage(data: {
    messageIds: number[];
    targetUsers?: number[];
    targetType: 'all' | 'specific' | 'multiple';
  }): Promise<void> {
    return request('/message/batch/send', {
      method: 'POST',
      data,
    });
  }

  // 获取消息发送统计
  static async getMessageStats(id: number): Promise<{
    totalSent: number;
    successCount: number;
    failedCount: number;
    readCount: number;
  }> {
    return request(`/message/stats/${id}`, {
      method: 'GET',
    });
  }
}

export default MessageService;
