import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, request } from '@umijs/max';
import {
  Button,
  Empty,
  Image,
  message,
  Modal,
  Popconfirm,
  Space,
  Tag,
} from 'antd';
import React, { useEffect, useState } from 'react';

// 活动数据类型
interface Activity {
  id?: number;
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
  createTime?: string;
  updateTime?: string;
}

const ActivityListPage: React.FC = () => {
  // mack 数据
  const mockData: Activity[] = [
    {
      id: 1,
      title: '活动1',
      isFree: true,
      startTime: '2023-08-01T10:00:00',
      endTime: '2023-08-01T12:00:00',
      registrationDeadline: '2023-07-31T23:59:59',
      location: '地点1',
      purpose: '目的1',
      minParticipants: 5,
      maxParticipants: 20,
      registrationConditions: '条件1',
      activityProcess: [
        {
          startTime: '2023-08-01T10:00:00',
          endTime: '2023-08-01T11:00:00',
          content: '流程1',
        },
      ],
      status: 'pending',
      currentParticipants: 10,
      images: ['https://example.com/image1.jpg'],
    },
    {
      id: 2,
      title: '活动2',
      isFree: false,
      fee: 50,
      feeDetail: '包含午餐',
      startTime: '2023-09-15T14:00:00',
      endTime: '2023-09-15T18:00:00',
      registrationDeadline: '2023-09-10T23:59:59',
      location: '地点2',
      purpose: '目的2',
      minParticipants: 10,
      maxParticipants: 50,
      registrationConditions: '条件2',
      activityProcess: [
        {
          startTime: '2023-09-15T14:00:00',
          endTime: '2023-09-15T16:00:00',
          content: '流程2',
        },
      ],
      status: 'ended',
      currentParticipants: 30,
      images: ['https://example.com/image2.jpg'],
    },
  ];
  const [dataSource, setDataSource] = useState<Activity[]>(mockData);
  const [loading, setLoading] = useState(false);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  // const [currentActivityId, setCurrentActivityId] = useState<number | undefined>(undefined);
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // 获取活动列表
  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await request('/bossOfflineEvent/boss/page', {
        method: 'GET',
      });
      setDataSource(response.data || []);
    } catch (error) {
      message.error('获取活动列表失败');
    } finally {
      setLoading(false);
    }
  };

  // 审批活动
  const handleApprove = async (id: number, approved: boolean) => {
    try {
      await request('/bossOfflineEvent/backEndApprove', {
        method: 'POST',
        data: { id, approved },
      });
      message.success(approved ? '审批通过' : '审批拒绝');
      fetchActivities();
    } catch (error) {
      message.error('审批失败');
    }
  };

  // 删除活动
  const handleDelete = async (id: number) => {
    try {
      await request(`/bossOfflineEvent/activities/${id}`, {
        method: 'DELETE',
      });
      message.success('删除成功');
      fetchActivities();
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 获取活动评价
  const fetchReviews = async (activityId: number) => {
    setReviewsLoading(true);
    try {
      const response = await request('/bossOfflineEvent/reviews', {
        method: 'GET',
        params: { activityId },
      });
      setReviews(response?.data || []);
    } catch (error) {
      message.error('获取评价失败');
    } finally {
      setReviewsLoading(false);
    }
  };

  const openReviewModal = (activityId: number | undefined) => {
    if (!activityId) return;
    // setCurrentActivityId(activityId);
    setReviewModalVisible(true);
    fetchReviews(activityId);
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

  // 计算倒计时
  const getCountdown = (endTime: string) => {
    const now = new Date().getTime();
    const end = new Date(endTime).getTime();
    const diff = end - now;

    if (diff <= 0) return '已结束';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}天${hours}小时`;
    if (hours > 0) return `${hours}小时${minutes}分钟`;
    return `${minutes}分钟`;
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const columns = [
    {
      title: '活动图片',
      dataIndex: 'images',
      key: 'images',
      width: 120,
      hideInSearch: true,
      render: (_: any, record: Activity) => (
        <Image.PreviewGroup>
          <Space>
            {record.images?.slice(0, 3).map((img, index) => (
              <Image
                key={index}
                width={60}
                height={40}
                src={img}
                style={{ objectFit: 'cover', borderRadius: 4 }}
              />
            ))}
          </Space>
        </Image.PreviewGroup>
      ),
    },
    {
      title: '活动标题',
      dataIndex: 'title',
      key: 'title',
      width: 200,
      ellipsis: true,
      hideInSearch: false,
    },
    {
      title: '活动时间',
      dataIndex: 'startTime',
      key: 'startTime',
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
      render: (_: any, record: Activity) => formatTime(record.startTime),
    },
    {
      title: '活动地点',
      dataIndex: 'location',
      key: 'location',
      width: 120,
      ellipsis: true,
      hideInSearch: false,
    },
    {
      title: '活动状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      hideInSearch: false,
      valueType: 'select',
      valueEnum: {
        pending: { text: '待审批', status: 'Default' },
        approved: { text: '已审批', status: 'Success' },
        rejected: { text: '已拒绝', status: 'Error' },
        ongoing: { text: '进行中', status: 'Processing' },
        ended: { text: '已结束', status: 'Default' },
      },
      render: (_: any, record: Activity) => {
        const statusMap = {
          pending: { color: 'orange', text: '待审批' },
          approved: { color: 'green', text: '已通过' },
          rejected: { color: 'red', text: '已拒绝' },
          ongoing: { color: 'blue', text: '进行中' },
          ended: { color: 'gray', text: '已结束' },
        };
        const config = statusMap[record.status as keyof typeof statusMap] || {
          color: 'default',
          text: record.status,
        };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '人数',
      key: 'participants',
      width: 100,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Activity) => (
        <div>
          <div>
            {record.currentParticipants}/{record.maxParticipants}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            最少{record.minParticipants}人
          </div>
        </div>
      ),
    },
    {
      title: '费用',
      key: 'fee',
      width: 100,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Activity) => (
        <div>
          {record.isFree ? (
            <Tag color="green">免费</Tag>
          ) : (
            <div>
              <div>¥{record.fee}</div>
              {record.feeDetail && (
                <div style={{ fontSize: '12px', color: '#666' }}>
                  {record.feeDetail}
                </div>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: '倒计时',
      dataIndex: 'endTime',
      key: 'countdown',
      width: 120,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Activity) => {
        const countdown = getCountdown(record.endTime);
        return (
          <div
            style={{
              fontSize: '12px',
              color: countdown === '已结束' ? '#999' : '#f50',
            }}
          >
            {countdown}
          </div>
        );
      },
    },
    {
      title: '评价管理',
      key: 'review',
      width: 120,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Activity) => (
        <Button
          type="primary"
          size="small"
          disabled={record.status !== 'ended'}
          onClick={() => {
            if (record.status === 'ended') {
              openReviewModal(record.id);
            }
          }}
        >
          评价列表
        </Button>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      hideInSearch: true,
      search: false,
      render: (_: any, record: Activity) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => {
              // 查看活动详情
              window.open(`/operation/activityDetail/${record.id}`, '_blank');
            }}
          >
            详情
          </Button>

          {record.status === 'pending' && (
            <>
              <Button
                type="link"
                size="small"
                icon={<CheckOutlined />}
                onClick={() => handleApprove(record.id!, true)}
              >
                通过
              </Button>
              <Button
                type="link"
                size="small"
                danger
                icon={<CloseOutlined />}
                onClick={() => handleApprove(record.id!, false)}
              >
                拒绝
              </Button>
            </>
          )}

          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              // 编辑活动
              window.open(`/operation/activityEdit/${record.id}`, '_blank');
            }}
          >
            编辑
          </Button>

          <Popconfirm
            title="确定要删除这个活动吗？"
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
      title="活动列表"
      subTitle="管理所有线下活动，包括审批、编辑、删除等操作"
      extra={[
        <Button
          key="add"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push('/operation/activityCreate')}
        >
          发布新活动
        </Button>,
      ]}
    >
      <ProTable<Activity>
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        rowKey="id"
        scroll={{ x: 1400 }}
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
          <Button key="refresh" onClick={fetchActivities} loading={loading}>
            刷新
          </Button>,
        ]}
      />
      <Modal
        title="评价列表"
        open={reviewModalVisible}
        onCancel={() => setReviewModalVisible(false)}
        footer={null}
        width={1000}
      >
        {reviewsLoading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>
        ) : reviews.length === 0 ? (
          <Empty description="暂无数据" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  <th style={{ padding: 12, textAlign: 'left' }}>用户ID</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>评论状态</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>活动评分</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>
                    活动文本评论
                  </th>
                  <th style={{ padding: 12, textAlign: 'left' }}>
                    活动图片评论
                  </th>
                  <th style={{ padding: 12, textAlign: 'left' }}>领队评分</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>
                    领队文本评论
                  </th>
                  <th style={{ padding: 12, textAlign: 'left' }}>领队回复</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>操作</th>
                  <th style={{ padding: 12, textAlign: 'left' }}>操作人</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((r: any, idx: number) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: 12 }}>
                      {r.userName || r.userId || '无'}
                    </td>
                    <td style={{ padding: 12 }}>{r.status || '存在'}</td>
                    <td style={{ padding: 12, whiteSpace: 'pre-wrap' }}>
                      {r.scores
                        ? `总体 ${r.scores.total}\n项目 ${r.scores.item}`
                        : '无'}
                    </td>
                    <td style={{ padding: 12 }}>{r.text || '无'}</td>
                    <td style={{ padding: 12 }}>
                      {r.images && r.images.length > 0 ? (
                        <div style={{ display: 'flex', gap: 8 }}>
                          {r.images.map((img: string, i: number) => (
                            <img
                              key={i}
                              src={img}
                              style={{
                                width: 60,
                                height: 60,
                                objectFit: 'cover',
                                borderRadius: 4,
                              }}
                            />
                          ))}
                        </div>
                      ) : (
                        '无'
                      )}
                    </td>
                    <td style={{ padding: 12 }}>{r.leaderScore ?? '无'}</td>
                    <td style={{ padding: 12 }}>{r.leaderText || '无'}</td>
                    <td style={{ padding: 12 }}>{r.leaderReply || '无'}</td>
                    <td style={{ padding: 12 }}>
                      <Button size="small" danger>
                        删除
                      </Button>
                    </td>
                    <td style={{ padding: 12 }}>{r.operator || '无'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default ActivityListPage;
