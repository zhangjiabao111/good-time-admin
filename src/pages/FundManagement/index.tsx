import type {
  AccountInfo,
  ConsumeRecord,
  WithdrawDetailRecord,
  WithdrawRecord,
} from '@/services/fundManagement/typings';
import { PageContainer } from '@ant-design/pro-layout';
import {
  Button,
  Card,
  Input,
  Modal,
  Space,
  Table,
  Tabs,
  Tag,
  message,
} from 'antd';
import { useState } from 'react';
import {
  accountMock,
  withdrawMock,
  consumeMock,
  withdrawDetailMock,
} from '@/mock';

const { TabPane } = Tabs;

const FundManagement = () => {
  const [activeTab, setActiveTab] = useState('accountInfo');
  const [userId, setUserId] = useState('');
  const [accountData, setAccountData] = useState<AccountInfo[]>([]);
  const [withdrawData, setWithdrawData] = useState<WithdrawRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [approveModalVisible, setApproveModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<WithdrawRecord | null>(
    null,
  );

  // 消费记录弹窗
  const [consumeModalVisible, setConsumeModalVisible] = useState(false);
  const [consumeRecords, setConsumeRecords] = useState<ConsumeRecord[]>([]);
  const [consumeLoading, setConsumeLoading] = useState(false);

  // 提现记录弹窗
  const [withdrawRecordModalVisible, setWithdrawRecordModalVisible] =
    useState(false);
  const [withdrawRecords, setWithdrawRecords] = useState<
    WithdrawDetailRecord[]
  >([]);
  const [withdrawRecordLoading, setWithdrawRecordLoading] = useState(false);

  // 搜索账户信息（使用 mock 数据）
  const handleSearchAccount = async () => {
    if (!userId) {
      message.warning('请输入用户ID');
      return;
    }
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据，根据用户ID过滤
      const filteredData = accountMock.filter((item) =>
        item.userId.includes(userId)
      );
      setAccountData(filteredData as unknown as AccountInfo[]);
    } catch (error) {
      message.error('查询失败');
    } finally {
      setLoading(false);
    }
  };

  // 查看消费记录（使用 mock 数据）
  const handleViewConsumeRecord = async (record: AccountInfo) => {
    setConsumeLoading(true);
    setConsumeModalVisible(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setConsumeRecords(consumeMock as unknown as ConsumeRecord[]);
    } catch (error) {
      message.error('获取消费记录失败');
    } finally {
      setConsumeLoading(false);
    }
  };

  // 查看提现记录（使用 mock 数据）
  const handleViewWithdrawRecord = async (record: AccountInfo) => {
    setWithdrawRecordLoading(true);
    setWithdrawRecordModalVisible(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setWithdrawRecords(withdrawDetailMock as unknown as WithdrawDetailRecord[]);
    } catch (error) {
      message.error('获取提现记录失败');
    } finally {
      setWithdrawRecordLoading(false);
    }
  };

  // 获取提现列表（使用 mock 数据）
  const fetchWithdrawList = async (searchUserId?: string) => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据，根据用户ID过滤
      let filteredData = [...withdrawMock];
      if (searchUserId || userId) {
        filteredData = filteredData.filter((item) =>
          item.userId.includes(searchUserId || userId)
        );
      }
      setWithdrawData(filteredData as unknown as WithdrawRecord[]);
    } catch (error) {
      message.error('查询失败');
    } finally {
      setLoading(false);
    }
  };

  // 搜索提现审批
  const handleSearchWithdraw = () => {
    if (!userId) {
      message.warning('请输入用户ID');
      return;
    }
    fetchWithdrawList();
  };

  // 打开审批弹窗
  const handleApprove = (record: WithdrawRecord) => {
    setCurrentRecord(record);
    setApproveModalVisible(true);
  };

  // 提交审批（使用 mock 数据）
  const handleSubmitApprove = async (action: 'approve' | 'reject') => {
    if (!currentRecord) return;

    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(action === 'approve' ? '审批通过' : '已驳回');
      setApproveModalVisible(false);
      fetchWithdrawList();
    } catch (error) {
      message.error('操作失败');
    }
  };

  // 切换标签时重置数据
  const handleTabChange = (key: string) => {
    setActiveTab(key);
    setUserId('');
    setAccountData([]);
    setWithdrawData([]);
  };

  // 账户信息列表的列
  const accountColumns = [
    {
      title: '用户ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: '账户余额（元）',
      dataIndex: 'balance',
      key: 'balance',
      render: (balance: number) => `¥${balance.toFixed(2)}`,
    },
    {
      title: '消费记录',
      key: 'consumeRecord',
      render: (_: any, record: AccountInfo) => (
        <Button type="link" onClick={() => handleViewConsumeRecord(record)}>
          消费列表
        </Button>
      ),
    },
    {
      title: '提现记录',
      key: 'withdrawRecord',
      render: (_: any, record: AccountInfo) => (
        <Button type="primary" onClick={() => handleViewWithdrawRecord(record)}>
          提现列表
        </Button>
      ),
    },
  ];

  // 提现审批列表的列
  const withdrawColumns = [
    {
      title: '用户ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => `¥${amount.toFixed(2)}`,
    },
    {
      title: '流水',
      dataIndex: 'transactionNo',
      key: 'transactionNo',
    },
    {
      title: '提现方式',
      dataIndex: 'withdrawType',
      key: 'withdrawType',
      render: (type: string) => (type === 'wechat' ? '微信零钱' : '银行卡'),
    },
    {
      title: '提交时间',
      dataIndex: 'submitTime',
      key: 'submitTime',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          pending: { color: 'orange', text: '待审批' },
          approved: { color: 'green', text: '已通过' },
          rejected: { color: 'red', text: '已驳回' },
        };
        const config = statusMap[status] || { color: 'default', text: status };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '审批',
      key: 'approve',
      render: (_: any, record: WithdrawRecord) => (
        <Button
          type="primary"
          disabled={record.status !== 'pending'}
          onClick={() => handleApprove(record)}
        >
          操作
        </Button>
      ),
    },
    {
      title: '审批人',
      dataIndex: 'approver',
      key: 'approver',
      render: (approver: string) => approver || '-',
    },
    {
      title: '审批时间',
      dataIndex: 'approveTime',
      key: 'approveTime',
      render: (time: string) => time || '-',
    },
  ];

  return (
    <PageContainer>
      <Card>
        <Tabs activeKey={activeTab} onChange={handleTabChange}>
          <TabPane tab="账户信息" key="accountInfo">
            <div style={{ marginBottom: 16 }}>
              <Space>
                <span>用户ID：</span>
                <Input
                  placeholder="请输入"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  style={{ width: 300 }}
                  onPressEnter={handleSearchAccount}
                />
                <Button
                  type="primary"
                  onClick={handleSearchAccount}
                  loading={loading}
                >
                  查询
                </Button>
              </Space>
            </div>
            <Table
              columns={accountColumns}
              dataSource={accountData}
              rowKey="userId"
              loading={loading}
              pagination={false}
            />
          </TabPane>

          <TabPane tab="提现审批" key="withdrawApproval">
            <div style={{ marginBottom: 16 }}>
              <Space>
                <span>用户ID：</span>
                <Input
                  placeholder="请输入"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  style={{ width: 300 }}
                  onPressEnter={handleSearchWithdraw}
                />
                <Button
                  type="primary"
                  onClick={handleSearchWithdraw}
                  loading={loading}
                >
                  查询
                </Button>
              </Space>
            </div>
            <Table
              columns={withdrawColumns}
              dataSource={withdrawData}
              rowKey="id"
              loading={loading}
              pagination={{
                showTotal: (total) => `共 ${total} 条`,
                showSizeChanger: true,
              }}
            />
          </TabPane>
        </Tabs>
      </Card>

      {/* 审批弹窗 */}
      <Modal
        title="提现审批"
        open={approveModalVisible}
        onCancel={() => setApproveModalVisible(false)}
        footer={[
          <Button
            key="reject"
            danger
            onClick={() => handleSubmitApprove('reject')}
          >
            驳回
          </Button>,
          <Button
            key="approve"
            type="primary"
            onClick={() => handleSubmitApprove('approve')}
          >
            通过
          </Button>,
        ]}
      >
        {currentRecord && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <strong>用户ID：</strong>
              {currentRecord.userId}
            </div>
            <div>
              <strong>提现金额：</strong>¥{currentRecord.amount.toFixed(2)}
            </div>
            <div>
              <strong>流水号：</strong>
              {currentRecord.transactionNo}
            </div>
            <div>
              <strong>提现方式：</strong>
              {currentRecord.withdrawType === 'wechat' ? '微信零钱' : '银行卡'}
            </div>
            <div>
              <strong>提交时间：</strong>
              {currentRecord.submitTime}
            </div>
          </Space>
        )}
      </Modal>

      {/* 消费记录弹窗 */}
      <Modal
        title="消费记录"
        open={consumeModalVisible}
        onCancel={() => setConsumeModalVisible(false)}
        footer={null}
        width={1200}
      >
        <Table
          columns={[
            {
              title: '消费类型',
              dataIndex: 'consumeType',
              key: 'consumeType',
            },
            {
              title: '消费方式',
              dataIndex: 'paymentMethod',
              key: 'paymentMethod',
            },
            {
              title: '金额',
              dataIndex: 'amount',
              key: 'amount',
              render: (amount: number) => `${amount.toFixed(2)}`,
            },
            {
              title: '时间',
              dataIndex: 'time',
              key: 'time',
            },
          ]}
          dataSource={consumeRecords}
          rowKey="id"
          loading={consumeLoading}
          pagination={{
            showTotal: (total) => `共 ${total} 条`,
            pageSize: 10,
          }}
        />
      </Modal>

      {/* 提现记录弹窗 */}
      <Modal
        title="提现记录"
        open={withdrawRecordModalVisible}
        onCancel={() => setWithdrawRecordModalVisible(false)}
        footer={null}
        width={1400}
      >
        <Table
          columns={[
            {
              title: '金额',
              dataIndex: 'amount',
              key: 'amount',
              render: (amount: number) => `${amount.toFixed(2)}`,
            },
            {
              title: '流水',
              dataIndex: 'transactionNo',
              key: 'transactionNo',
            },
            {
              title: '提现方式',
              dataIndex: 'withdrawType',
              key: 'withdrawType',
              render: (type: string) =>
                type === 'wechat' ? '微信零钱' : '银行卡',
            },
            {
              title: '提交时间',
              dataIndex: 'submitTime',
              key: 'submitTime',
            },
            {
              title: '状态',
              dataIndex: 'status',
              key: 'status',
              render: (status: string) => {
                const statusMap: Record<
                  string,
                  { color: string; text: string }
                > = {
                  pending: { color: 'orange', text: '待审批' },
                  approved: { color: 'green', text: '已通过' },
                  rejected: { color: 'red', text: '不通过' },
                };
                const config = statusMap[status] || {
                  color: 'default',
                  text: status,
                };
                return <Tag color={config.color}>{config.text}</Tag>;
              },
            },
            {
              title: '不通过原因',
              dataIndex: 'rejectReason',
              key: 'rejectReason',
              render: (reason: string) => reason || '无',
            },
            {
              title: '审批人',
              dataIndex: 'approver',
              key: 'approver',
              render: (approver: string) => approver || '无',
            },
            {
              title: '审批时间',
              dataIndex: 'approveTime',
              key: 'approveTime',
              render: (time: string) => time || '无',
            },
          ]}
          dataSource={withdrawRecords}
          rowKey="id"
          loading={withdrawRecordLoading}
          pagination={{
            showTotal: (total) => `共 ${total} 条`,
            pageSize: 10,
          }}
        />
      </Modal>
    </PageContainer>
  );
};

export default FundManagement;
