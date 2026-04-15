import { CheckOutlined, CloseOutlined, EditOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import {
  Button,
  Card,
  Descriptions,
  Image,
  message,
  Space,
  Spin,
  Tag,
} from 'antd';
import React, { useEffect, useState } from 'react';
import { useParams } from 'umi';

// 活动数据类型
interface Activity {
  id: number;
  title: string;
  isFree: boolean;
  fee?: number;
  feeDetail?: string;
  startTime: string;
  endTime: string;
  registrationDeadline: string;
  location: string;
  locationDetail?: string;
  purpose: string;
  minParticipants: number;
  maxParticipants: number;
  registrationConditions: string;
  activityProcess: Array<{
    startTime: string;
    endTime: string;
    content: string;
  }>;
  status: 'pending' | 'approved' | 'rejected' | 'ongoing' | 'ended';
  currentParticipants: number;
  images: string[];
  createTime: string;
  updateTime: string;
}

// 活动详情 mock 数据
const activityDetailMock: Activity = {
  id: 1,
  title: '周末登山活动 - 香山公园',
  isFree: false,
  fee: 99,
  feeDetail: '包含保险和领队服务费',
  startTime: '2024-01-20 08:00:00',
  endTime: '2024-01-20 18:00:00',
  registrationDeadline: '2024-01-18 23:59:59',
  location: '香山公园',
  locationDetail: '东门集合',
  purpose: '户外运动、交友',
  minParticipants: 5,
  maxParticipants: 30,
  registrationConditions: '身体健康，适合户外运动',
  activityProcess: [
    {
      startTime: '2024-01-20 08:00:00',
      endTime: '2024-01-20 08:30:00',
      content: '集合签到，发放物资',
    },
    {
      startTime: '2024-01-20 08:30:00',
      endTime: '2024-01-20 12:00:00',
      content: '登山活动',
    },
    {
      startTime: '2024-01-20 12:00:00',
      endTime: '2024-01-20 13:30:00',
      content: '山顶休息、午餐',
    },
    {
      startTime: '2024-01-20 13:30:00',
      endTime: '2024-01-20 16:30:00',
      content: '下山活动',
    },
    {
      startTime: '2024-01-20 16:30:00',
      endTime: '2024-01-20 18:00:00',
      content: '活动总结，解散',
    },
  ],
  status: 'pending',
  currentParticipants: 15,
  images: [
    'https://picsum.photos/400/300?random=50',
    'https://picsum.photos/400/300?random=51',
    'https://picsum.photos/400/300?random=52',
  ],
  createTime: '2024-01-10 10:00:00',
  updateTime: '2024-01-10 10:00:00',
};

const ActivityDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(false);

  // 获取活动详情（使用 mock 数据）
  const fetchActivityDetail = async () => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setActivity({ ...activityDetailMock, id: Number(id) || 1 });
    } catch (error) {
      message.error('获取活动详情失败');
    } finally {
      setLoading(false);
    }
  };

  // 审批活动（使用 mock 数据）
  const handleApprove = async (approved: boolean) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(approved ? '审批通过' : '审批拒绝');
      // 更新活动状态
      setActivity((prev) =>
        prev
          ? {
              ...prev,
              status: approved ? 'approved' : 'rejected',
            }
          : null
      );
    } catch (error) {
      message.error('审批失败');
    }
  };

  // 格式化时间
  const formatTime = (timeStr: string) => {
    const date = new Date(timeStr);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekday = weekdays[date.getDay()];
    return `${month}.${day} ${weekday} ${hour}:${minute}`;
  };

  useEffect(() => {
    if (id) {
      fetchActivityDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <PageContainer>
        <Spin
          size="large"
          style={{ display: 'block', textAlign: 'center', padding: '50px' }}
        />
      </PageContainer>
    );
  }

  if (!activity) {
    return (
      <PageContainer>
        <Card>活动不存在</Card>
      </PageContainer>
    );
  }

  const statusMap = {
    pending: { color: 'orange', text: '待审批' },
    approved: { color: 'green', text: '已通过' },
    rejected: { color: 'red', text: '已拒绝' },
    ongoing: { color: 'blue', text: '进行中' },
    ended: { color: 'gray', text: '已结束' },
  };
  const statusConfig = statusMap[activity.status] || {
    color: 'default',
    text: activity.status,
  };

  return (
    <PageContainer
      title="活动详情"
      subTitle={activity.title}
      extra={[
        <Button
          key="edit"
          icon={<EditOutlined />}
          onClick={() => {
            window.open(`/operation/activityEdit/${activity.id}`, '_blank');
          }}
        >
          编辑活动
        </Button>,
        activity.status === 'pending' && (
          <Space key="approve">
            <Button
              type="primary"
              icon={<CheckOutlined />}
              onClick={() => handleApprove(true)}
            >
              审批通过
            </Button>
            <Button
              danger
              icon={<CloseOutlined />}
              onClick={() => handleApprove(false)}
            >
              审批拒绝
            </Button>
          </Space>
        ),
      ]}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {/* 基本信息 */}
        <Card title="基本信息">
          <Descriptions column={2}>
            <Descriptions.Item label="活动标题" span={2}>
              {activity.title}
            </Descriptions.Item>
            <Descriptions.Item label="活动目的">
              <Tag color="blue">{activity.purpose}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="活动状态">
              <Tag color={statusConfig.color}>{statusConfig.text}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="活动时间">
              {formatTime(activity.startTime)} - {formatTime(activity.endTime)}
            </Descriptions.Item>
            <Descriptions.Item label="报名截止">
              {formatTime(activity.registrationDeadline)}
            </Descriptions.Item>
            <Descriptions.Item label="活动地点">
              {activity.location}
            </Descriptions.Item>
            <Descriptions.Item label="详细地址">
              {activity.locationDetail || '无'}
            </Descriptions.Item>
            <Descriptions.Item label="参与人数">
              {activity.currentParticipants}/{activity.maxParticipants}人 （最少
              {activity.minParticipants}人）
            </Descriptions.Item>
            <Descriptions.Item label="费用信息">
              {activity.isFree ? (
                <Tag color="green">免费</Tag>
              ) : (
                <div>
                  <div>¥{activity.fee}</div>
                  {activity.feeDetail && (
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {activity.feeDetail}
                    </div>
                  )}
                </div>
              )}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* 活动图片 */}
        {activity.images && activity.images.length > 0 && (
          <Card title="活动图片">
            <Image.PreviewGroup>
              <Space>
                {activity.images.map((img, index) => (
                  <Image
                    key={index}
                    width={200}
                    height={150}
                    src={img}
                    style={{ objectFit: 'cover', borderRadius: 8 }}
                  />
                ))}
              </Space>
            </Image.PreviewGroup>
          </Card>
        )}

        {/* 报名条件 */}
        <Card title="报名条件">
          <div style={{ whiteSpace: 'pre-wrap' }}>
            {activity.registrationConditions}
          </div>
        </Card>

        {/* 活动流程 */}
        <Card title="活动流程">
          <Space direction="vertical" style={{ width: '100%' }}>
            {activity.activityProcess.map((process, index) => (
              <Card key={index} size="small" title={`流程 ${index + 1}`}>
                <Descriptions column={1}>
                  <Descriptions.Item label="时间">
                    {formatTime(process.startTime)} -{' '}
                    {formatTime(process.endTime)}
                  </Descriptions.Item>
                  <Descriptions.Item label="内容">
                    <div style={{ whiteSpace: 'pre-wrap' }}>
                      {process.content}
                    </div>
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            ))}
          </Space>
        </Card>

        {/* 创建信息 */}
        <Card title="创建信息">
          <Descriptions column={2}>
            <Descriptions.Item label="创建时间">
              {new Date(activity.createTime).toLocaleString()}
            </Descriptions.Item>
            <Descriptions.Item label="更新时间">
              {new Date(activity.updateTime).toLocaleString()}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </Space>
    </PageContainer>
  );
};

export default ActivityDetailPage;
