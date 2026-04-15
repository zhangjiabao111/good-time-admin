import type { DepartmentInfo, MemberInfo } from '@/types/asset';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Button, message, Popconfirm, Space, Switch } from 'antd';
import dayjs from 'dayjs';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { departmentMock } from '@/mock';

interface ActionType {
  reload: (resetPageIndex?: boolean) => void;
}

// 成员 mock 数据
const memberMock: MemberInfo[] = [
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    email: 'admin@example.com',
    departmentId: 1,
    status: 1,
    addTime: '2024-01-01 10:00:00',
    lastLoginTime: '2024-01-15 14:30:00',
  },
  {
    id: 2,
    username: 'operator1',
    name: '运营员1',
    email: 'operator1@example.com',
    departmentId: 2,
    status: 1,
    addTime: '2024-01-02 11:00:00',
    lastLoginTime: '2024-01-14 16:45:00',
  },
  {
    id: 3,
    username: 'operator2',
    name: '运营员2',
    email: 'operator2@example.com',
    departmentId: 2,
    status: 0,
    addTime: '2024-01-03 09:30:00',
    lastLoginTime: '2024-01-10 08:20:00',
  },
  {
    id: 4,
    username: 'marketer',
    name: '市场专员',
    email: 'marketer@example.com',
    departmentId: 3,
    status: 1,
    addTime: '2024-01-04 14:00:00',
    lastLoginTime: '2024-01-15 10:15:00',
  },
];

const Member: React.FC = () => {
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [departmentList, setDepartmentList] = useState<DepartmentInfo[]>([]);
  const [loadingSwichers, setLoadingSwichers] = useState<
    Record<number, boolean>
  >({});

  useEffect(() => {
    // 使用 mock 数据
    setDepartmentList(departmentMock as unknown as DepartmentInfo[]);
  }, []);

  const handleToggleEnabled = useCallback(async (record: MemberInfo) => {
    try {
      setLoadingSwichers((prev) => ({ ...prev, [record.id]: true }));
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(record.status === 1 ? '禁用成功' : '启用成功');
      actionRef.current?.reload();
      setLoadingSwichers((prev) => ({ ...prev, [record.id]: false }));
    } catch (error) {
      message.error(record.status === 1 ? '禁用失败' : '启用失败');
      setLoadingSwichers((prev) => ({ ...prev, [record.id]: false }));
    }
  }, []);

  const handleDelete = useCallback(async (id?: number) => {
    if (!id) {
      return;
    }
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      message.error('删除失败');
    }
  }, []);

  const columns: ProColumns<MemberInfo>[] = [
    {
      title: '成员账号',
      dataIndex: 'username',
      search: false,
    },
    {
      title: '姓名',
      dataIndex: 'name',
    },
    {
      title: '邮箱地址',
      dataIndex: 'email',
      search: false,
    },
    {
      title: '所属部门',
      dataIndex: 'departmentId',
      filters: true,
      onFilter: true,
      valueType: 'select',
      valueEnum: Object.fromEntries(
        departmentList.map((item) => [String(item.id), { text: item.name }]),
      ),
    },
    {
      title: '添加时间',
      dataIndex: 'addTime',
      search: false,
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginTime',
      render: (_, record) =>
        record.lastLoginTime
          ? dayjs(record.lastLoginTime).format('YYYY-MM-DD hh:mm:ss')
          : '-',
      search: false,
    },
    {
      title: '是否启用',
      dataIndex: 'status',
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          loading={loadingSwichers[record.id]}
          onChange={() => handleToggleEnabled(record)}
        />
      ),
      search: false,
    },
    {
      title: '操作',
      fixed: 'right',
      width: 200,
      search: false,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<SettingOutlined />}
            onClick={() =>
              navigate(`/authManagement/member/authSetting/${record.id}`)
            }
          >
            权限设置
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() =>
              navigate(`/authManagement/member/update/${record.id}`)
            }
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个用户吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleRequest = async (params: any) => {
    // 模拟 API 延迟
    await new Promise((resolve) => setTimeout(resolve, 300));
    // 使用 mock 数据，根据参数过滤
    let filteredData = [...memberMock];
    if (params.name) {
      filteredData = filteredData.filter((item) =>
        item.name.includes(params.name)
      );
    }
    if (params.departmentId) {
      filteredData = filteredData.filter(
        (item) => item.departmentId === params.departmentId
      );
    }
    return {
      success: true,
      data: filteredData as unknown as MemberInfo[],
      total: filteredData.length,
    };
  };

  const filterData = (dataSource: MemberInfo[]) =>
    dataSource.filter((item: MemberInfo) => item.status !== 2);

  return (
    <PageContainer
      header={{
        title: false,
        breadcrumb: {},
      }}
    >
      <ProTable
        actionRef={actionRef as any}
        columns={columns}
        headerTitle="成员管理列表"
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/authManagement/member/add')}
          >
            新增
          </Button>,
        ]}
        request={handleRequest}
        postData={filterData}
        pagination={{ pageSize: 10 }}
        rowKey="id"
      />
    </PageContainer>
  );
};

export default Member;
