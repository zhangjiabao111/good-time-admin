import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, Image, message, Modal, Popconfirm, Space, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

// 消息数据类型
interface Message {
  id?: number;
  title: string;
  content: string;
  type: 'text' | 'image' | 'mixed' | 'activity';
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  targetUsers?: number[]; // 目标用户ID列表
  targetType: 'all' | 'specific' | 'multiple'; // 推送目标类型
  status: 'draft' | 'sent' | 'sending' | 'failed';
  sendTime?: string;
  createTime?: string;
  updateTime?: string;
  senderId?: number;
  senderName?: string;
}

// 用户数据类型
interface User {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
}

// 消息 mock 数据
const messageMock: Message[] = [
  {
    id: 1,
    title: '欢迎新用户',
    content: '欢迎加入我们的平台，祝您使用愉快！',
    type: 'text',
    targetType: 'all',
    status: 'sent',
    sendTime: '2024-01-15 10:00:00',
    createTime: '2024-01-15 09:30:00',
    updateTime: '2024-01-15 10:00:00',
    senderName: '管理员',
  },
  {
    id: 2,
    title: '活动邀请',
    content: '本周六有精彩的线下活动，快来参加吧！',
    type: 'activity',
    imageUrl: 'https://picsum.photos/400/200?random=30',
    actionText: '立即报名',
    actionUrl: '/operation/activityList',
    targetType: 'all',
    status: 'draft',
    createTime: '2024-01-14 14:00:00',
    updateTime: '2024-01-14 14:00:00',
    senderName: '运营员1',
  },
  {
    id: 3,
    title: '新功能上线',
    content: '我们上线了新的搜索功能，让您更方便找到喜欢的内容。',
    type: 'mixed',
    imageUrl: 'https://picsum.photos/400/200?random=31',
    targetType: 'all',
    status: 'sent',
    sendTime: '2024-01-13 16:30:00',
    createTime: '2024-01-13 15:00:00',
    updateTime: '2024-01-13 16:30:00',
    senderName: '市场专员',
  },
  {
    id: 4,
    title: '系统维护通知',
    content: '今晚10点至凌晨2点将进行系统维护，期间可能影响您的使用，请提前做好准备。',
    type: 'text',
    targetType: 'all',
    status: 'sending',
    createTime: '2024-01-12 09:00:00',
    updateTime: '2024-01-12 09:00:00',
    senderName: '管理员',
  },
];

// 用户 mock 数据
const userMock: User[] = [
  {
    id: 1,
    username: 'user001',
    nickname: '测试用户1',
    avatar: 'https://picsum.photos/40/40?random=40',
  },
  {
    id: 2,
    username: 'user002',
    nickname: '测试用户2',
    avatar: 'https://picsum.photos/40/40?random=41',
  },
  {
    id: 3,
    username: 'user003',
    nickname: '测试用户3',
    avatar: 'https://picsum.photos/40/40?random=42',
  },
];

const MessageManagementPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewMessage, setPreviewMessage] = useState<Message | null>(null);

  // 获取消息列表（使用 mock 数据）
  const fetchMessages = async (params?: any) => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据，根据参数过滤
      let filteredData = [...messageMock];
      if (params?.title) {
        filteredData = filteredData.filter((item) =>
          item.title.includes(params.title)
        );
      }
      if (params?.type) {
        filteredData = filteredData.filter((item) => item.type === params.type);
      }
      if (params?.status) {
        filteredData = filteredData.filter((item) => item.status === params.status);
      }
      return {
        data: filteredData,
        total: filteredData.length,
        success: true,
      };
    } catch (error) {
      message.error('获取消息列表失败');
      return {
        data: [],
        total: 0,
        success: false,
      };
    } finally {
      setLoading(false);
    }
  };

  // 获取用户列表（使用 mock 数据）
  const fetchUsers = async () => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setUsers([...userMock]);
    } catch (error) {
      message.error('获取用户列表失败');
    }
  };

  // 删除消息（使用 mock 数据）
  const handleDelete = async (id: number) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('删除成功');
      fetchMessages();
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 发送消息（使用 mock 数据）
  const handleSend = async (id: number) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('发送成功');
      fetchMessages();
    } catch (error) {
      message.error('发送失败');
    }
  };

  // 预览消息
  const handlePreview = (record: Message) => {
    setPreviewMessage(record);
    setPreviewVisible(true);
  };

  // 格式化时间
  const formatTime = (timeStr: string) => {
    const date = new Date(timeStr);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return `${month}-${day} ${hour}:${minute}`;
  };

  // 获取目标用户名称
  const getTargetUserNames = (targetUsers?: number[]) => {
    if (!targetUsers || targetUsers.length === 0) return '全部用户';
    const names = targetUsers.map((id) => {
      const user = users.find((u) => u.id === id);
      return user ? user.nickname : `用户${id}`;
    });
    return names.join(', ');
  };

  useEffect(() => {
    fetchMessages();
    fetchUsers();
  }, []);

  const columns = [
    {
      title: '消息标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
      ellipsis: true,
      hideInSearch: false,
    },
    {
      title: '消息类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      hideInSearch: false,
      valueType: 'select',
      valueEnum: {
        text: { text: '文本消息', status: 'Default' },
        image: { text: '图片消息', status: 'Processing' },
        mixed: { text: '图文消息', status: 'Success' },
        activity: { text: '活动消息', status: 'Warning' },
      },
      render: (_: any, record: Message) => {
        const typeMap = {
          text: { color: 'default', text: '文本' },
          image: { color: 'blue', text: '图片' },
          mixed: { color: 'green', text: '图文' },
          activity: { color: 'orange', text: '活动' },
        };
        const config = typeMap[record.type as keyof typeof typeMap] || {
          color: 'default',
          text: record.type,
        };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '消息内容',
      dataIndex: 'content',
      key: 'content',
      width: 300,
      ellipsis: true,
      hideInSearch: false,
      render: (text: string, record: Message) => (
        <div>
          <div style={{ marginBottom: 4 }}>{text}</div>
          {record.imageUrl && (
            <Image
              width={60}
              height={40}
              src={record.imageUrl}
              style={{ objectFit: 'cover', borderRadius: 4 }}
            />
          )}
          {record.actionText && (
            <Tag color="blue" style={{ marginTop: 4 }}>
              {record.actionText}
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: '推送目标',
      key: 'target',
      width: 150,
      hideInSearch: true,
      render: (_: any, record: Message) => {
        const targetMap = {
          all: { color: 'green', text: '全部用户' },
          specific: { color: 'blue', text: '指定用户' },
          multiple: { color: 'orange', text: '多个用户' },
        };
        const config = targetMap[
          record.targetType as keyof typeof targetMap
        ] || {
          color: 'default',
          text: record.targetType,
        };
        return (
          <div>
            <Tag color={config.color}>{config.text}</Tag>
            {record.targetType !== 'all' && record.targetUsers && (
              <div style={{ fontSize: '12px', color: '#666', marginTop: 2 }}>
                {getTargetUserNames(record.targetUsers)}
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      hideInSearch: false,
      valueType: 'select',
      valueEnum: {
        draft: { text: '草稿', status: 'Default' },
        sent: { text: '已发送', status: 'Success' },
        sending: { text: '发送中', status: 'Processing' },
        failed: { text: '发送失败', status: 'Error' },
      },
      render: (_: any, record: Message) => {
        const statusMap = {
          draft: { color: 'default', text: '草稿' },
          sent: { color: 'green', text: '已发送' },
          sending: { color: 'blue', text: '发送中' },
          failed: { color: 'red', text: '发送失败' },
        };
        const config = statusMap[record.status as keyof typeof statusMap] || {
          color: 'default',
          text: record.status,
        };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '发送时间',
      dataIndex: 'sendTime',
      key: 'sendTime',
      width: 150,
      hideInSearch: false,
      valueType: 'dateRange',
      search: {
        transform: (value: any) => {
          return {
            startTime: value?.[0],
            endTime: value?.[1],
          };
        },
      },
      render: (text: string) => (text ? formatTime(text) : '-'),
    },
    {
      title: '创建人',
      dataIndex: 'senderName',
      key: 'senderName',
      width: 100,
      hideInSearch: false,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Message) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handlePreview(record)}
          >
            预览
          </Button>

          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              history.push(`/messageManagement/messageEdit/${record.id}`);
            }}
          >
            编辑
          </Button>

          {record.status === 'draft' && (
            <Button
              type="link"
              size="small"
              icon={<SendOutlined />}
              onClick={() => handleSend(record.id!)}
            >
              发送
            </Button>
          )}

          <Popconfirm
            title="确定要删除这条消息吗？"
            onConfirm={() => handleDelete(record.id!)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer
      title="消息管理"
      subTitle="管理系统消息推送，包括创建、编辑、发送和删除消息"
      extra={[
        <Button
          key="add"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push('/messageManagement/messageCreate')}
        >
          新建消息
        </Button>,
      ]}
    >
      <ProTable<Message>
        columns={columns}
        request={fetchMessages}
        loading={loading}
        rowKey="id"
        search={{
          collapsed: false,
          collapseRender: false,
        }}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        toolBarRender={() => [
          <Button
            key="refresh"
            onClick={() => fetchMessages()}
            loading={loading}
          >
            刷新
          </Button>,
        ]}
      />

      {/* 消息预览弹窗 */}
      <Modal
        title="消息预览"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button key="close" onClick={() => setPreviewVisible(false)}>
            关闭
          </Button>,
        ]}
        width={600}
      >
        {previewMessage && (
          <div style={{ padding: '20px 0' }}>
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ margin: 0, marginBottom: 8 }}>
                {previewMessage.title}
              </h3>
              <div style={{ color: '#666', fontSize: '14px' }}>
                类型: <Tag color="blue">{previewMessage.type}</Tag>
                <span style={{ marginLeft: 16 }}>
                  状态: <Tag color="green">{previewMessage.status}</Tag>
                </span>
              </div>
            </div>

            <div
              style={{
                background: '#f5f5f5',
                padding: 16,
                borderRadius: 8,
                marginBottom: 16,
              }}
            >
              <div style={{ marginBottom: 8 }}>{previewMessage.content}</div>
              {previewMessage.imageUrl && (
                <Image
                  width="100%"
                  src={previewMessage.imageUrl}
                  style={{ borderRadius: 4 }}
                />
              )}
              {previewMessage.actionText && (
                <div style={{ marginTop: 12 }}>
                  <Button type="primary" size="small">
                    {previewMessage.actionText}
                  </Button>
                </div>
              )}
            </div>

            <div style={{ fontSize: '12px', color: '#999' }}>
              <div>
                推送目标: {getTargetUserNames(previewMessage.targetUsers)}
              </div>
              <div>创建时间: {previewMessage.createTime}</div>
              {previewMessage.sendTime && (
                <div>发送时间: {previewMessage.sendTime}</div>
              )}
              <div>创建人: {previewMessage.senderName}</div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default MessageManagementPage;
