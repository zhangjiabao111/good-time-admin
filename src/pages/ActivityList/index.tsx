import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import {
  Button,
  Image,
  Input,
  message,
  Modal,
  Popconfirm,
  Space,
  Table,
  Tag,
} from 'antd';
import { TableProps } from 'antd/lib';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { activityMock, reviewMock } from '@/mock';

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
  currentParticipants: number;
  images: string[];
  createTime?: string;
  updateTime?: string;
  [prop: string]: any;
}

const ActivityListPage: React.FC = () => {
  // mack 数据
  const [dataSource, setDataSource] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  // const [currentActivityId, setCurrentActivityId] = useState<number | undefined>(undefined);
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  const [tableParams, setTableParams] = useState<any>({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });
  const [currentActivityId, setCurrentActivityId] = useState<number>();
  const [operationRow, setOperationRow] = useState<Record<string, any> | null>(
    null,
  );
  const [deleteCommentReason, setDeleteCommentReason] = useState('');

  const [deleteCommentModalVisible, setDeleteCommentModalVisible] =
    useState(false);

  const { TextArea } = Input;

  // 获取活动列表（使用 mock 数据）
  const fetchActivities = async ({
    current: pageNo = 1,
    pageSize = 10,
  } = {}) => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setDataSource([...activityMock]);
    } catch (error) {
      message.error('获取活动列表失败');
    } finally {
      setLoading(false);
    }
  };

  // 审批活动（使用 mock 数据）
  const handleApprove = async (id: number, approved: boolean) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(approved ? '审批通过' : '审批拒绝');
      fetchActivities();
    } catch (error) {
      message.error('审批失败');
    }
  };

  // 删除活动（使用 mock 数据）
  const handleDelete = async (id: number) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('删除成功');
      fetchActivities();
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 获取活动评价（使用 mock 数据）
  const fetchReviews = (activityId: number | undefined = currentActivityId) => {
    if (!activityId) return;
    setCurrentActivityId(activityId);
    setReviewsLoading(true);
    
    // 模拟 API 延迟
    setTimeout(() => {
      try {
        // 使用 mock 数据，将 mock 数据转换为符合页面格式的数据
        const formattedReviews = reviewMock.map((item) => ({
          id: item.id,
          userId: item.userId,
          userName: item.userName,
          status: item.status === '存在' ? 1 : 2,
          activityEvaluateItemList: item.scores ? [
            { item: 0, rating: item.scores.total || 0 },
            { item: 1, rating: item.scores.item || 0 },
            { item: 2, rating: item.scores.atmosphere || 0 },
            { item: 3, rating: item.scores.duration || 0 },
            { item: 4, rating: item.scores.cost || 0 },
            { item: 5, rating: item.scores.people || 0 },
          ] : [],
          evaluateContent: item.text,
          activityEvaluateImageList: item.images?.map((img) => ({ imgUrl: img })) || [],
          rating: item.leaderScore,
          createTime: '2024-01-15 10:30:00',
          tourLeaderReply: item.leaderReply,
          replyTime: '2024-01-16 09:00:00',
          deleteUser: item.operator,
          deleteTime: item.status === '已删除' ? '2024-01-15 14:00:00' : undefined,
          deleteReason: item.status === '已删除' ? '内容违规' : undefined,
        }));
        
        setReviews(formattedReviews);
        setTableParams({
          pagination: {
            current: 1,
            pageSize: 10,
            total: formattedReviews.length,
          },
        });
      } catch (error) {
        message.error('获取评价失败');
      } finally {
        setReviewsLoading(false);
      }
    }, 300);
  };

  const openReviewModal = (activityId: number | undefined) => {
    if (!activityId) return;
    // setCurrentActivityId(activityId);
    setReviewModalVisible(true);
    fetchReviews(activityId);
    setTableParams({
      pagination: {
        current: 1,
        pageSize: 10,
      },
    });
  };

  // 格式化时间
  const formatTime = (timeStr: number) => {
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

  const handleDeleteComment = (row: Record<string, any>) => {
    setDeleteCommentReason('');
    setOperationRow(row);
    setDeleteCommentModalVisible(true);
  };

  const handleDeleteCommentConfirm = async () => {
    if (!deleteCommentReason) {
      message.error('请填写删除原因');
    } else {
      try {
        // 模拟 API 延迟
        await new Promise((resolve) => setTimeout(resolve, 300));
        message.success('删除成功');
        fetchReviews();
        setDeleteCommentModalVisible(false);
      } catch (error) {
        message.error('删除失败');
      }
    }
  };

  const statusTitleMap = ['总体', '项目', '氛围', '时长', '费用', '人数'];

  const statusMap = {
    5: '非常满意',
    4: '满意',
    3: '一般',
    2: '差',
    1: '非常差',
  };

  useEffect(() => {
    // fetchActivities();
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
            {/* {record.images?.slice(0, 3).map((img, index) => ( */}
            <Image
              width={60}
              height={40}
              src={record.mainImageUrl}
              style={{ objectFit: 'cover', borderRadius: 4 }}
            />
            {/* ))} */}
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
      render: (_: any, record: Activity) => formatTime(record.startTimeStamp),
    },
    {
      title: '活动地点',
      dataIndex: 'addressDetail',
      key: 'addressDetail',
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
          1: { color: 'orange', text: '未开始' },
          2: { color: 'green', text: '活动进行' },
          3: { color: 'red', text: '活动已结束' },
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
            {record.registeredCount} / {record.maxNumber}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            最少{record.minNumber}人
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
          {!record.needFee ? (
            <Tag color="green">免费</Tag>
          ) : (
            <div>
              <div>¥{record.fee}</div>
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
        const countdown = getCountdown(record.endTimeStamp);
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
          disabled={record.status !== 3}
          onClick={() => {
            if (record.status === 3) {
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

  const reviewsColumns = [
    {
      title: '用户ID',
      dataIndex: 'userId',
      textWrap: 'word-break',
      render: (val) => <div style={{ width: '120px' }}>{val}</div>,
    },
    {
      title: '评论状态',
      dataIndex: 'status',
      width: 120,
      render: (value: any) => (
        <div
          style={{
            width: '100px',
            ...(value === 2 ? { color: '#ef4444' } : {}),
          }}
        >
          {value === 1 ? '存在' : value === 2 ? '已删除' : '无'}
        </div>
      ),
    },
    {
      title: '活动评分',
      dataIndex: 'activityEvaluateItemList',
      render: (v) => (
        <div style={{ width: '120px' }}>
          {v
            ?.sort((a, b) => a.item - b.item)
            .map((item, index) => (
              <div key={index}>
                <span>{statusTitleMap[index]}：</span>
                <span>{statusMap[item.rating]}</span>
              </div>
            )) || '无'}
        </div>
      ),
    },
    {
      title: '活动文本评论',
      dataIndex: 'evaluateContent',
      render: (v) => (
        <div style={{ width: '200px', wordBreak: 'break-all' }}>
          {v || '无'}
        </div>
      ),
    },
    {
      title: '活动图片评论',
      dataIndex: 'activityEvaluateImageList',
      render: (v) => (
        <div style={{ display: 'flex', width: '200px' }}>
          {v?.map((item: any, i: number) => (
            <Image key={i} src={item.imgUrl} width={60} />
          )) || '无 '}
        </div>
      ),
    },
    {
      title: '领队评分',
      dataIndex: 'rating',
      render: (val) => (
        <div style={{ width: '120px' }}>
          {val === 5
            ? '非常满意'
            : val === 4
            ? '满意'
            : val === 3
            ? '一般'
            : val === 2
            ? '差'
            : val === 1
            ? '非常差'
            : '无'}
        </div>
      ),
    },
    {
      title: '评论发布时间',
      dataIndex: 'createTime',
      width: 120,
      render: (val) => (
        <div style={{ width: '120px' }}>
          {val ? dayjs(val).format('YYYY-MM-DD HH:mm') : '无'}
        </div>
      ),
    },
    {
      title: '领队文本评论',
      dataIndex: 'tourLeaderReply',
      width: 120,
      render: (val) => <div style={{ width: '120px' }}>{val || '无'}</div>,
    },
    {
      title: '领队回复时间',
      dataIndex: 'replyTime',
      width: 120,
      render: (val) => (
        <div style={{ width: '120px' }}>
          {val ? dayjs(val).format('YYYY-MM-DD HH:mm') : '无'}
        </div>
      ),
    },
    {
      title: '操作',
      width: 120,
      render: (_, r) => (
        <Button
          disabled={r.status === 2}
          size="small"
          danger
          onClick={() => handleDeleteComment(r)}
        >
          删除
        </Button>
      ),
    },
    {
      title: '删除人员',
      dataIndex: 'deleteUser',
      width: 120,
      render: (val) => <div style={{ width: '120px' }}>{val || '无'}</div>,
    },
    {
      title: '删除时间',
      dataIndex: 'deleteTime',
      width: 120,
      render: (val) => (
        <div style={{ width: '120px' }}>
          {val ? dayjs(val).format('YYYY-MM-DD HH:mm') : '无'}
        </div>
      ),
    },
    {
      title: '删除理由',
      dataIndex: 'deleteReason',
      width: 120,
      render: (val) => <div style={{ width: '120px' }}>{val || '无'}</div>,
    },
  ];

  const handleTableChange: TableProps<any>['onChange'] = (
    pagination,
    filters,
    sorter,
  ) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
      sortField: Array.isArray(sorter) ? undefined : sorter.field,
    });

    // `dataSource` is useless since `pageSize` changed
    if (pagination.pageSize !== tableParams.pagination?.pageSize) {
      setReviews([]);
    }
  };

  useEffect(fetchReviews, [
    tableParams.pagination?.current,
    tableParams.pagination?.pageSize,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
  ]);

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
        request={fetchActivities}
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
        width={1250}
      >
        {/* : reviews.length === 0 ? (
          <Empty description="暂无数据" />
        )  */}
        <Table<any>
          scroll={{
            x: true,
            y: 500,
          }}
          columns={reviewsColumns}
          rowKey={(record) => record.id}
          dataSource={reviews}
          pagination={tableParams.pagination}
          loading={reviewsLoading}
          onChange={handleTableChange}
        />
      </Modal>
      <Modal
        title="确定删除"
        open={deleteCommentModalVisible}
        onCancel={() => setDeleteCommentModalVisible(false)}
        onOk={() => handleDeleteCommentConfirm()}
        width={500}
      >
        <TextArea
          value={deleteCommentReason}
          onChange={(e) => setDeleteCommentReason(e.target.value)}
          rows={5}
          style={{ resize: 'none' }}
        />
      </Modal>
    </PageContainer>
  );
};

export default ActivityListPage;
