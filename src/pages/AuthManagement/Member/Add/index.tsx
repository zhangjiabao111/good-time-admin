import {
  addMember,
  getDepartmentList,
  getMemberById,
  updateMember,
} from '@/services/authManage/member';
import type { DepartmentInfo, MemberInfo } from '@/types/asset';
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

const AddMember: React.FC = () => {
  const navigate = useNavigate();
  const matchUpdate = useMatch('/authManagement/member/update/:id');
  const isUpdate = !!matchUpdate;
  const isAdd = !matchUpdate;
  const [departmentList, setDepartmentList] = useState<DepartmentInfo[]>([]);
  const [isLoadingUpdateData, setIsLoadingUpdateData] = useState(isUpdate);
  const [initialValues, setInitialValues] = useState<Partial<MemberInfo>>({});

  useEffect(() => {
    const fetchDepartmentList = async () => {
      const res = await getDepartmentList();
      setDepartmentList(res?.data || []);
    };
    fetchDepartmentList();
  }, []);

  useEffect(() => {
    const fetchInitialData = async () => {
      if (isUpdate && matchUpdate?.params?.id) {
        try {
          const res = await getMemberById(matchUpdate.params.id as string);
          const memberData = res?.data;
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

  const handleSubmit = async (values: any) => {
    try {
      if (isAdd) {
        const res = await addMember({
          name: values.name,
          username: values.username,
          password: values.password,
          departmentId: values.departmentId,
        });
        if (res.code === 200) {
          message.success('新增成功');
          setTimeout(() => {
            navigate('/authManagement/member');
          }, 1000);
        } else {
          message.error('新增失败');
        }
      } else {
        const res = await updateMember({
          id: Number(matchUpdate?.params?.id),
          ...values,
        });
        if (res.code === 200) {
          message.success('更新成功');
          setTimeout(() => {
            navigate('/authManagement/member');
          }, 1000);
        } else {
          message.error('更新失败');
        }
      }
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
