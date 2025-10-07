import { CheckOutlined, CloseOutlined, EditOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { request } from '@umijs/max';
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

const ActivityDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(false);

  // 获取活动详情
  const fetchActivityDetail = async () => {
    setLoading(true);
    try {
      const response = await request(`/bossOfflineEvent/detail`, {
        method: 'GET',
        params: { id },
      });
      setActivity(response.data);
    } catch (error) {
      message.error('获取活动详情失败');
    } finally {
      setLoading(false);
    }
  };

  // 审批活动
  const handleApprove = async (approved: boolean) => {
    try {
      await request('/bossOfflineEvent/backEndApprove', {
        method: 'POST',
        data: { id: Number(id), approved },
      });
      message.success(approved ? '审批通过' : '审批拒绝');
      fetchActivityDetail();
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
