import { RedoOutlined, SearchOutlined } from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Image,
  Input,
  Row,
  Select,
  Space,
  Tag,
  message,
} from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { reportMock } from '@/mock';

const { Option } = Select;
const { RangePicker } = DatePicker;

// 举报记录数据类型
interface ReportRecord {
  id?: number;
  reporterUserId: string;
  reporterUser: {
    id: number;
    userId: string;
    userName: string;
    city: string;
    age: number;
    avatar: string;
    height: number;
    weight: number;
    professionFirstLevel: string;
    professionSecondLevel: string;
    monologue: string;
  };
  reportedUserId: string;
  reportedUser: {
    id: number;
    userId: string;
    userName: string;
    city: string;
    age: number;
    avatar: string;
    height: number;
    weight: number;
    professionFirstLevel: string;
    professionSecondLevel: string;
    monologue: string;
  };
  reportType: string;
  reportContent: string;
  reportReason: string;
  status: 'pending' | 'processed' | 'rejected' | 'ignored';
  createTime?: string;
  updateTime?: string;
}

// 查询表单数据类型
interface SearchForm {
  reporterUserName?: string;
  reportedUserName?: string;
  reportType?: string;
  status?: string;
  createTime?: [dayjs.Dayjs, dayjs.Dayjs];
}
interface PageInfo {
  pageNo: number;
  pageSize: number;
}
// 举报类型选项
const REPORT_TYPES = [
  { label: '政治敏感', value: '1' },
  { label: '暴力色情低俗', value: '2' },
  { label: '不友善的内容', value: '3' },
  { label: '造谣诽谤', value: '4' },
  { label: '广告营销', value: '5' },
  { label: '透露联系方式', value: '6' },
  { label: '其他', value: '7' },
];

const ReportListPage: React.FC = () => {
  const [dataSource, setDataSource] = useState<ReportRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [searchParams, setSearchParams] = useState<SearchForm>({});
  const [pageinfo, setPageInfo] = useState<PageInfo>({
    pageNo: 1,
    pageSize: 10,
  });
  // 获取举报列表（使用 mock 数据）
  const fetchReports = async (params?: any) => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      let filteredData = [...reportMock];
      
      // 根据查询参数过滤数据（模拟搜索功能）
      if (params) {
        if (params.reporterUserId) {
          filteredData = filteredData.filter(
            (item) => item.reporterUserId.includes(params.reporterUserId)
          );
        }
        if (params.reportedUserId) {
          filteredData = filteredData.filter(
            (item) => item.reportedUserId.includes(params.reportedUserId)
          );
        }
        if (params.reportReason) {
          filteredData = filteredData.filter(
            (item) => item.reportType === params.reportReason
          );
        }
      }
      
      setDataSource(filteredData);
    } catch (error) {
      message.error('获取举报列表失败');
    } finally {
      setLoading(false);
    }
  };

  // 处理举报
  // const handleProcess = async (id: number, status: 'processed' | 'rejected' | 'ignored') => {
  //   try {
  //     await request('/report/process', {
  //       method: 'POST',
  //       data: { id, status },
  //     });
  //     message.success('处理成功');
  //     fetchReports(searchParams);
  //   } catch (error) {
  //     message.error('处理失败');
  //   }
  // };

  // 删除举报
  // const handleDelete = async (id: number) => {
  //   try {
  //     await request(`/report/${id}`, {
  //       method: 'DELETE',
  //     });
  //     message.success('删除成功');
  //     fetchReports(searchParams);
  //   } catch (error) {
  //     message.error('删除失败');
  //   }
  // };

  // 处理查询
  const handleSearch = (values: SearchForm) => {
    const params = {
      ...values,
      searchCreateStartTime: values.createTime?.[0]?.format(
        'YYYY-MM-DD HH:mm:ss',
      ),
      searchCreateEndTime: values.createTime?.[1]?.format(
        'YYYY-MM-DD HH:mm:ss',
      ),
    };
    delete params.createTime;

    setSearchParams(values);
    fetchReports(params);
  };

  // 重置查询
  const handleReset = () => {
    form.resetFields();
    setSearchParams({});
    fetchReports();
  };

  // 格式化时间
  const formatTime = (timeStr: string) => {
    return dayjs(timeStr).format('YYYY-MM-DD HH:mm:ss');
  };

  // 计算时间间隔
  const getTimeAgo = (timeStr: string) => {
    const now = dayjs();
    const time = dayjs(timeStr);
    const diffMinutes = now.diff(time, 'minute');
    const diffHours = now.diff(time, 'hour');
    const diffDays = now.diff(time, 'day');

    if (diffMinutes < 60) {
      return `${diffMinutes}分钟前`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else {
      return `${diffDays}天前`;
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      fixed: 'left',
      hideInSearch: true,
    },
    {
      title: '举报用户',
      dataIndex: 'reporterUser',
      key: 'reporterUser',
      width: 160,
      fixed: 'left',
      hideInSearch: true,
      render: (_: any, record: ReportRecord) => (
        <Space>
          {record.reporterUser.avatar && (
            <Image
              width={40}
              height={40}
              src={record.reporterUser.avatar}
              style={{ borderRadius: '50%', objectFit: 'cover' }}
              preview={false}
            />
          )}
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.reporterUser.userName}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              举报发起者id: {record.reporterUserId}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.reporterUser.age}岁 · {record.reporterUser.city}
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: '被举报用户',
      dataIndex: 'reportedUser',
      key: 'reportedUser',
      width: 160,
      hideInSearch: true,
      render: (_: any, record: ReportRecord) => (
        <Space>
          {record.reportedUser.avatar && (
            <Image
              width={40}
              height={40}
              src={record.reportedUser.avatar}
              style={{ borderRadius: '50%', objectFit: 'cover' }}
              preview={false}
            />
          )}
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.reportedUser.userName}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              被举报者id: {record.reportedUserId}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.reportedUser.age}岁 · {record.reportedUser.city}
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: '举报类型',
      dataIndex: 'reportType',
      key: 'reportType',
      width: 120,
      hideInSearch: false,
      valueType: 'select',
      valueEnum: {
        HARASSMENT: { text: '骚扰行为' },
        FALSE_INFO: { text: '虚假信息' },
        INAPPROPRIATE: { text: '不当内容' },
        FRAUD: { text: '欺诈行为' },
        OTHER: { text: '其他' },
      },
      render: (_: any, record: ReportRecord) => {
        const typeConfig = REPORT_TYPES.find(
          (item) => item.value === record.reportType,
        );
        return <Tag color="blue">{typeConfig?.label || record.reportType}</Tag>;
      },
    },
    {
      title: '举报内容',
      dataIndex: 'reportContent',
      key: 'reportContent',
      width: 200,
      ellipsis: true,
      hideInSearch: true,
    },
    {
      title: '举报原因',
      dataIndex: 'reportReason',
      key: 'reportReason',
      width: 180,
      ellipsis: true,
      hideInSearch: false,
    },
    {
      title: '举报时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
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
      render: (_: any, record: ReportRecord) => (
        <div>
          <div>{formatTime(record.createTime!)}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {getTimeAgo(record.createTime!)}
          </div>
        </div>
      ),
    },
    // {
    //   title: '操作',
    //   key: 'action',
    //   width: 220,
    //   fixed: 'right',
    //   hideInSearch: true,
    //   search: false,
    //   render: (_: any, record: ReportRecord) => (
    //     <Space>
    //       <Button
    //         type="link"
    //         size="small"
    //         icon={<EyeOutlined />}
    //         onClick={() => {
    //           // 查看举报详情
    //           window.open(`/operation/reportDetail/${record.id}`, '_blank');
    //         }}
    //       >
    //         详情
    //       </Button>

    //       {record.status === 'pending' && (
    //         <>
    //           <Button
    //             type="link"
    //             size="small"
    //             icon={<CheckOutlined />}
    //             onClick={() => handleProcess(record.id!, 'processed')}
    //           >
    //             处理
    //           </Button>
    //           <Button
    //             type="link"
    //             size="small"
    //             danger
    //             icon={<CloseOutlined />}
    //             onClick={() => handleProcess(record.id!, 'rejected')}
    //           >
    //             拒绝
    //           </Button>
    //         </>
    //       )}

    //       <Popconfirm
    //         title="确定要删除这个举报记录吗？"
    //         onConfirm={() => handleDelete(record.id!)}
    //         okText="确定"
    //         cancelText="取消"
    //       >
    //         <Button type="link" size="small" danger icon={<DeleteOutlined />}>
    //           删除
    //         </Button>
    //       </Popconfirm>
    //     </Space>
    //   ),
    // },
  ];

  // 查询表单
  const searchForm = (
    <Card size="small" style={{ marginBottom: 16 }}>
      <Form form={form} layout="vertical" onFinish={handleSearch}>
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item label="举报发起者id" name="reporterUserId">
              <Input placeholder="请输入举报用户id" allowClear />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="被举报者id" name="reportedUserId">
              <Input placeholder="请输入被举报用户id" allowClear />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="举报原因" name="reportReason">
              <Select placeholder="请选择举报原因" allowClear>
                {REPORT_TYPES.map((type) => (
                  <Option key={type.value} value={type.value}>
                    {type.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="举报时间" name="createTime">
              <RangePicker
                style={{ width: '100%' }}
                showTime
                placeholder={['开始时间', '结束时间']}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label=" ">
              <Space>
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  htmlType="submit"
                >
                  查询
                </Button>
                <Button icon={<RedoOutlined />} onClick={handleReset}>
                  重置
                </Button>
              </Space>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );

  return (
    <PageContainer
      title="举报记录管理"
      subTitle="管理用户举报记录，包括处理、拒绝、忽略等操作"
      //   extra={[
      //     <Button
      //       key="export"
      //       onClick={() => {
      //         // 导出功能
      //         message.info('导出功能开发中');
      //       }}
      //     >
      //       导出数据
      //     </Button>,
      //   ]}
    >
      {searchForm}

      <ProTable<ReportRecord>
        columns={columns as any[]}
        dataSource={dataSource}
        loading={loading}
        rowKey="id"
        search={false}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
          onChange: (pageNo, pageSize) => {
            // 分页功能
            console.log('分页', pageNo, pageSize);
            setPageInfo({
              pageNo,
              pageSize,
            });
          },
        }}
        scroll={{ x: 1500 }}
        sticky={{
          offsetHeader: -24, // 根据实际情况调整，确保在PageContainer下正确固定
        }}
        style={{
          minHeight: '400px',
        }}
        toolBarRender={() => [
          <Button
            key="refresh"
            onClick={() => fetchReports(searchParams)}
            loading={loading}
          >
            刷新
          </Button>,
        ]}
      />
    </PageContainer>
  );
};

export default ReportListPage;
