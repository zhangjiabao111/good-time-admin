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
import { Button, Image, Popconfirm, Space, Tag, message } from 'antd';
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
  const [dataSource, setDataSource] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);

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
      title: '操作',
      key: 'action',
      width: 200,
      hideInSearch: true,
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
        search={{
          labelWidth: 'auto',
          optionRender: ({ searchText, resetText }, { form }) => [
            <Button key="search" type="primary" onClick={() => form?.submit()}>
              {searchText}
            </Button>,
            <Button key="reset" onClick={() => form?.resetFields()}>
              {resetText}
            </Button>,
          ],
        }}
        form={{
          // 添加搜索表单字段
          initialValues: {},
        }}
        params={
          {
            // 搜索参数
          }
        }
        request={async (params) => {
          // 这里可以根据搜索条件过滤数据
          return {
            data: dataSource.filter((item) => {
              let match = true;

              // 活动标题搜索
              if (
                params.title &&
                !item.title.toLowerCase().includes(params.title.toLowerCase())
              ) {
                match = false;
              }

              // 活动地点搜索
              if (
                params.location &&
                !item.location
                  .toLowerCase()
                  .includes(params.location.toLowerCase())
              ) {
                match = false;
              }

              // 活动状态搜索
              if (params.status && item.status !== params.status) {
                match = false;
              }

              // 活动时间搜索
              if (params.startTime && params.endTime) {
                const activityStartTime = new Date(item.startTime);
                const searchStartTime = new Date(params.startTime);
                const searchEndTime = new Date(params.endTime);

                if (
                  activityStartTime < searchStartTime ||
                  activityStartTime > searchEndTime
                ) {
                  match = false;
                }
              }

              return match;
            }),
            success: true,
            total: dataSource.length,
          };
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
    </PageContainer>
  );
};

export default ActivityListPage;
