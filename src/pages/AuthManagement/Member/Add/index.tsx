import type { DepartmentInfo, MemberInfo } from '@/types/asset';
import { departmentMock } from '@/mock';
import {
  PageContainer,
  ProForm,
  ProFormDependency,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useMatch, useNavigate } from '@umijs/max';
import { Card, Space, Spin, message } from 'antd';
import React, { useEffect, useState } from 'react';

// 成员 mock 数据
const memberDetailMock: MemberInfo[] = [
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

const AddMember: React.FC = () => {
  const navigate = useNavigate();
  const matchUpdate = useMatch('/authManagement/member/update/:id');
  const isUpdate = !!matchUpdate;
  const isAdd = !matchUpdate;
  const [departmentList, setDepartmentList] = useState<DepartmentInfo[]>([]);
  const [isLoadingUpdateData, setIsLoadingUpdateData] = useState(isUpdate);
  const [initialValues, setInitialValues] = useState<Partial<MemberInfo>>({});

  useEffect(() => {
    // 使用 mock 数据
    setDepartmentList(departmentMock as unknown as DepartmentInfo[]);
  }, []);

  // 获取成员详情（使用 mock 数据）
  const getMemberByIdMock = (id: string) => {
    return memberDetailMock.find((item) => item.id === Number(id)) || {
      id: Number(id),
      username: 'unknown',
      name: '未知成员',
      email: '',
      departmentId: 1,
      status: 1,
      addTime: '',
      lastLoginTime: '',
    };
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      if (isUpdate && matchUpdate?.params?.id) {
        try {
          // 模拟 API 延迟
          await new Promise((resolve) => setTimeout(resolve, 300));
          // 使用 mock 数据
          const memberData = getMemberByIdMock(
            matchUpdate.params.id as string,
          );
          if (memberData) {
            setInitialValues({
              name: memberData.name || '',
              username: memberData.username || '',
              departmentId: memberData.departmentId || '',
            });
            setIsLoadingUpdateData(false);
          }
        } catch (e) {
          message.error('获取成员信息失败');
          setIsLoadingUpdateData(false);
        }
      }
    };
    fetchInitialData();
  }, [isUpdate, matchUpdate]);

  const handleBack = () => {
    navigate('/authManagement/member');
  };

  // 提交表单（使用 mock 数据）
  const handleSubmit = async (values: any) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(isAdd ? '新增成功' : '更新成功');
      setTimeout(() => {
        navigate('/authManagement/member');
      }, 1000);
    } catch (e) {
      message.error(isAdd ? '新增失败' : '更新失败');
    }
  };

  return (
    <PageContainer title={isAdd ? '新增成员' : '编辑成员'} onBack={handleBack}>
      <Card>
        {isLoadingUpdateData ? (
          <Spin />
        ) : (
          <ProForm
            initialValues={initialValues}
            onFinish={handleSubmit}
            submitter={{
              searchConfig: {
                submitText: '提交',
              },
              resetButtonProps: { style: { display: 'none' } },
              render: (props, doms) => {
                return <Space>{doms}</Space>;
              },
            }}
          >
            <ProFormText
              name="name"
              label="成员姓名"
              rules={[{ required: true, message: '请输入成员姓名' }]}
              placeholder="请输入成员姓名"
            />
            <ProFormSelect
              name="departmentId"
              label="角色"
              rules={[{ required: true, message: '请选择所属部门' }]}
              options={departmentList.map((item) => ({
                label: item.name,
                value: item.id,
              }))}
              placeholder="请选择所属部门"
            />
            <ProFormText
              name="username"
              label="账号"
              rules={[{ required: true, message: '请输入账号' }]}
              placeholder="请输入账号"
              disabled={isUpdate}
            />
            <ProFormText.Password
              name="password"
              label="密码"
              rules={isAdd ? [{ required: true, message: '请输入密码' }] : []}
              placeholder={isAdd ? '请输入密码' : '留空则不修改密码'}
            />
            <ProFormDependency name={['password']}>
              {({ password }) => (
                <ProFormText.Password
                  name="confirmPassword"
                  label="确认密码"
                  rules={[
                    password ? { required: true, message: '请确认密码' } : {},
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        const pwd = getFieldValue('password');
                        if (!pwd) {
                          return Promise.resolve();
                        }
                        if (!value || pwd === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error('两次输入的密码不一致'),
                        );
                      },
                    }),
                  ]}
                  placeholder={isAdd ? '请再次输入密码' : '留空则不修改密码'}
                />
              )}
            </ProFormDependency>
          </ProForm>
        )}
      </Card>
    </PageContainer>
  );
};

export default AddMember;
