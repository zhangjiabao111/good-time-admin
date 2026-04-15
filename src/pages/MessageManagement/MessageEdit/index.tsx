import {
  ArrowLeftOutlined,
  DeleteOutlined,
  SendOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useParams } from '@umijs/max';
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  message,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  Upload,
} from 'antd';
import React, { useEffect, useState } from 'react';

const { TextArea } = Input;
const { Option } = Select;

// 消息类型选项
const messageTypes = [
  { value: 'text', label: '文本消息', description: '纯文字消息' },
  { value: 'image', label: '图片消息', description: '单张图片消息' },
  { value: 'mixed', label: '图文消息', description: '文字+图片消息' },
  { value: 'activity', label: '活动消息', description: '活动推广消息' },
];

// 推送目标类型
const targetTypes = [
  { value: 'all', label: '全部用户', description: '推送给所有用户' },
  { value: 'specific', label: '指定用户', description: '推送给特定用户' },
  { value: 'multiple', label: '多个用户', description: '推送给多个用户' },
];

// 用户数据类型
interface User {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
}

// 消息数据类型
interface Message {
  id: number;
  title: string;
  content: string;
  type: 'text' | 'image' | 'mixed' | 'activity';
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  targetUsers?: number[];
  targetType: 'all' | 'specific' | 'multiple';
  status: 'draft' | 'sent' | 'sending' | 'failed';
}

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

// 消息 mock 数据
const messageDetailMock: Message = {
  id: 1,
  title: '活动邀请',
  content: '本周六有精彩的线下活动，快来参加吧！',
  type: 'activity',
  imageUrl: 'https://picsum.photos/400/200?random=30',
  actionText: '立即报名',
  actionUrl: '/operation/activityList',
  targetType: 'all',
  status: 'draft',
  targetUsers: [],
};

const MessageEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [messageData, setMessageData] = useState<Message | null>(null);

  // 获取消息详情（使用 mock 数据）
  const fetchMessageDetail = async () => {
    try {
      setLoading(true);
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      const mockData = { ...messageDetailMock, id: Number(id) || 1 };
      setMessageData(mockData);
      setImageUrl(mockData.imageUrl || '');
      setSelectedUsers(mockData.targetUsers || []);

      // 设置表单初始值
      form.setFieldsValue({
        title: mockData.title,
        content: mockData.content,
        type: mockData.type,
        actionText: mockData.actionText,
        actionUrl: mockData.actionUrl,
        targetType: mockData.targetType,
      });
    } catch (error) {
      message.error('获取消息详情失败');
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

  // 图片上传处理（使用 mock 数据）
  const handleImageUpload = async (file: any) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 500));
      // 模拟上传成功，使用随机图片 URL
      const randomImageUrl = `https://picsum.photos/400/200?random=${Date.now()}`;
      setImageUrl(randomImageUrl);
      form.setFieldsValue({ imageUrl: randomImageUrl });
      message.success('图片上传成功');
      return false; // 阻止默认上传行为
    } catch (error) {
      message.error('图片上传失败');
      return false;
    }
  };

  // 删除图片
  const handleImageRemove = () => {
    setImageUrl('');
    form.setFieldsValue({ imageUrl: undefined });
  };

  // 用户选择处理
  const handleUserSelect = (value: number[]) => {
    setSelectedUsers(value);
  };

  // 获取选中用户名称
  const getSelectedUserNames = () => {
    return selectedUsers.map((id) => {
      const user = users.find((u) => u.id === id);
      return user ? user.nickname : `用户${id}`;
    });
  };

  // 预览消息
  const handlePreview = () => {
    const values = form.getFieldsValue();
    if (!values.title || !values.content) {
      message.warning('请先填写消息标题和内容');
      return;
    }
    setPreviewVisible(true);
  };

  // 保存修改（使用 mock 数据）
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));

      message.success('保存成功');
      history.push('/messageManagement');
    } catch (error) {
      message.error('保存失败');
    } finally {
      setLoading(false);
    }
  };

  // 发送消息（使用 mock 数据）
  const handleSend = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 500));

      message.success('消息发送成功');
      history.push('/messageManagement');
    } catch (error) {
      message.error('消息发送失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchMessageDetail();
    }
    fetchUsers();
  }, [id]);

  const formValues = Form.useWatch([], form);

  return (
    <PageContainer
      title="编辑消息"
      subTitle={`编辑消息 ID: ${id}`}
      extra={[
        <Button
          key="back"
          icon={<ArrowLeftOutlined />}
          onClick={() => history.push('/messageManagement')}
        >
          返回列表
        </Button>,
      ]}
    >
      <Row gutter={24}>
        {/* 左侧：消息配置表单 */}
        <Col span={16}>
          <Card title="消息配置" style={{ marginBottom: 24 }}>
            <Form form={form} layout="vertical">
              <Form.Item
                label="消息标题"
                name="title"
                rules={[{ required: true, message: '请输入消息标题' }]}
              >
                <Input placeholder="请输入消息标题" />
              </Form.Item>

              <Form.Item
                label="消息类型"
                name="type"
                rules={[{ required: true, message: '请选择消息类型' }]}
              >
                <Select placeholder="请选择消息类型">
                  {messageTypes.map((type) => (
                    <Option key={type.value} value={type.value}>
                      <div>
                        <div>{type.label}</div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {type.description}
                        </div>
                      </div>
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
                label="消息内容"
                name="content"
                rules={[{ required: true, message: '请输入消息内容' }]}
              >
                <TextArea
                  rows={4}
                  placeholder="请输入消息内容"
                  showCount
                  maxLength={500}
                />
              </Form.Item>

              {(formValues?.type === 'image' ||
                formValues?.type === 'mixed' ||
                formValues?.type === 'activity') && (
                <Form.Item label="消息图片">
                  <Upload
                    listType="picture-card"
                    showUploadList={false}
                    beforeUpload={handleImageUpload}
                    accept="image/*"
                  >
                    {imageUrl ? (
                      <div style={{ position: 'relative' }}>
                        <img
                          src={imageUrl}
                          alt="preview"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            background: 'rgba(0,0,0,0.5)',
                            color: 'white',
                          }}
                          onClick={handleImageRemove}
                        />
                      </div>
                    ) : (
                      <div>
                        <UploadOutlined />
                        <div style={{ marginTop: 8 }}>上传图片</div>
                      </div>
                    )}
                  </Upload>
                  <div
                    style={{ fontSize: '12px', color: '#999', marginTop: 8 }}
                  >
                    支持 JPG、PNG 格式，建议尺寸 750x400
                  </div>
                </Form.Item>
              )}

              {(formValues?.type === 'mixed' ||
                formValues?.type === 'activity') && (
                <>
                  <Form.Item
                    label="操作按钮文字"
                    name="actionText"
                    rules={[{ required: true, message: '请输入操作按钮文字' }]}
                  >
                    <Input placeholder="如：立即体验、立即报名等" />
                  </Form.Item>

                  <Form.Item
                    label="操作链接"
                    name="actionUrl"
                    rules={[{ required: true, message: '请输入操作链接' }]}
                  >
                    <Input placeholder="如：/pages/information/chat" />
                  </Form.Item>
                </>
              )}
            </Form>
          </Card>

          <Card title="推送设置">
            <Form form={form} layout="vertical">
              <Form.Item
                label="推送目标"
                name="targetType"
                rules={[{ required: true, message: '请选择推送目标' }]}
              >
                <Select placeholder="请选择推送目标">
                  {targetTypes.map((type) => (
                    <Option key={type.value} value={type.value}>
                      <div>
                        <div>{type.label}</div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {type.description}
                        </div>
                      </div>
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              {formValues?.targetType === 'specific' && (
                <Form.Item label="选择用户">
                  <Select
                    placeholder="请选择用户"
                    value={selectedUsers[0]}
                    onChange={(value) => handleUserSelect([value])}
                    style={{ width: '100%' }}
                  >
                    {users.map((user) => (
                      <Option key={user.id} value={user.id}>
                        {user.nickname} ({user.username})
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              {formValues?.targetType === 'multiple' && (
                <Form.Item label="选择用户">
                  <Select
                    mode="multiple"
                    placeholder="请选择多个用户"
                    value={selectedUsers}
                    onChange={handleUserSelect}
                    style={{ width: '100%' }}
                  >
                    {users.map((user) => (
                      <Option key={user.id} value={user.id}>
                        {user.nickname} ({user.username})
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              )}

              {selectedUsers.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ marginBottom: 8, fontWeight: 'bold' }}>
                    已选择用户：
                  </div>
                  <div>
                    {getSelectedUserNames().map((name, index) => (
                      <Tag key={index} style={{ marginBottom: 4 }}>
                        {name}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}
            </Form>
          </Card>
        </Col>

        {/* 右侧：消息预览 */}
        <Col span={8}>
          <Card title="消息预览" style={{ position: 'sticky', top: 24 }}>
            <div
              style={{
                background: '#f5f5f5',
                padding: 16,
                borderRadius: 8,
                minHeight: 200,
              }}
            >
              {formValues?.title && formValues?.content ? (
                <div>
                  <div
                    style={{
                      background: 'white',
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: 8 }}>
                      {formValues.title}
                    </div>
                    <div style={{ marginBottom: 8 }}>{formValues.content}</div>
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt="preview"
                        style={{
                          width: '100%',
                          borderRadius: 4,
                          marginBottom: 8,
                        }}
                      />
                    )}
                    {formValues.actionText && (
                      <Button type="primary" size="small">
                        {formValues.actionText}
                      </Button>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    <div>
                      类型:{' '}
                      {
                        messageTypes.find((t) => t.value === formValues.type)
                          ?.label
                      }
                    </div>
                    <div>
                      目标:{' '}
                      {
                        targetTypes.find(
                          (t) => t.value === formValues.targetType,
                        )?.label
                      }
                    </div>
                    {selectedUsers.length > 0 && (
                      <div>用户: {getSelectedUserNames().join(', ')}</div>
                    )}
                    {messageData?.status && (
                      <div>
                        状态: <Tag color="blue">{messageData.status}</Tag>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    textAlign: 'center',
                    color: '#999',
                    padding: '40px 0',
                  }}
                >
                  请填写消息内容以预览
                </div>
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 底部操作按钮 */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'white',
          padding: '16px 24px',
          borderTop: '1px solid #f0f0f0',
          zIndex: 1000,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <Space>
            <Button onClick={handlePreview}>预览消息</Button>
            <Button onClick={handleSave} loading={loading}>
              保存修改
            </Button>
            {messageData?.status === 'draft' && (
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleSend}
                loading={loading}
              >
                立即发送
              </Button>
            )}
          </Space>
        </div>
      </div>

      {/* 预览弹窗 */}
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
        {formValues && (
          <div style={{ padding: '20px 0' }}>
            <div
              style={{
                background: '#f5f5f5',
                padding: 16,
                borderRadius: 8,
                marginBottom: 16,
              }}
            >
              <div style={{ fontWeight: 'bold', marginBottom: 8 }}>
                {formValues.title}
              </div>
              <div style={{ marginBottom: 8 }}>{formValues.content}</div>
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="preview"
                  style={{
                    width: '100%',
                    borderRadius: 4,
                    marginBottom: 8,
                  }}
                />
              )}
              {formValues.actionText && (
                <Button type="primary" size="small">
                  {formValues.actionText}
                </Button>
              )}
            </div>

            <div style={{ fontSize: '12px', color: '#999' }}>
              <div>
                类型:{' '}
                {messageTypes.find((t) => t.value === formValues.type)?.label}
              </div>
              <div>
                目标:{' '}
                {
                  targetTypes.find((t) => t.value === formValues.targetType)
                    ?.label
                }
              </div>
              {selectedUsers.length > 0 && (
                <div>用户: {getSelectedUserNames().join(', ')}</div>
              )}
              {messageData?.status && (
                <div>
                  状态: <Tag color="blue">{messageData.status}</Tag>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default MessageEditPage;
