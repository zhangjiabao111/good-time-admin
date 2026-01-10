import {
  deleteMember,
  getDepartmentList,
  postList,
  updateMember,
} from '@/services/authManage/member';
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

interface ActionType {
  reload: (resetPageIndex?: boolean) => void;
}

const Member: React.FC = () => {
  const navigate = useNavigate();
  const actionRef = useRef<ActionType>();
  const [departmentList, setDepartmentList] = useState<DepartmentInfo[]>([]);
  const [loadingSwichers, setLoadingSwichers] = useState<
    Record<number, boolean>
  >({});

  useEffect(() => {
    const fetchDepartmentList = async () => {
      const res = await getDepartmentList();
      setDepartmentList(res?.data || []);
    };
    fetchDepartmentList();
  }, []);

  const handleToggleEnabled = useCallback(async (record: MemberInfo) => {
    try {
      setLoadingSwichers((prev) => ({ ...prev, [record.id]: true }));
      const res = await updateMember({
        id: record.id,
        status: record.status === 1 ? 0 : 1,
      });
      if (res.code === 200) {
        message.success(record.status === 1 ? '禁用成功' : '启用成功');
        actionRef.current?.reload();
      } else {
        message.error(record.status === 1 ? '禁用失败' : '启用失败');
      }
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
      const res = await deleteMember(String(id));
      if (res.code === 200) {
        message.success('删除成功');
        actionRef.current?.reload();
      } else {
        message.error('删除失败');
      }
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
    const res = await postList({
      pageNo: params.current,
      pageSize: params.pageSize,
      name: params.name,
      departmentId: params.departmentId,
    });
    return {
      success: true,
      data: (res?.data?.records || []) as unknown as MemberInfo[],
      total: res?.data?.total || 0,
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
