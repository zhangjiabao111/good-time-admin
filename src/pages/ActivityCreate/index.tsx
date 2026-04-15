import { activityMock } from '@/mock';
import {
  PageContainer,
  ProForm,
  ProFormDateTimePicker,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useNavigate, useParams } from '@umijs/max';
import { Card, Space, message } from 'antd';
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
  activityProcess: string;
  images: string;
  status?: string;
  currentParticipants?: number;
  createTime?: string;
  updateTime?: string;
}

const ActivityCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [form] = ProForm.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = !!id;

  // 活动目的选项
  const purposeOptions = [
    { label: '交友', value: '交友' },
    { label: '亲子', value: '亲子' },
    { label: '娱乐', value: '娱乐' },
  ];

  // 获取活动详情（使用 mock 数据）
  const fetchActivityDetail = async () => {
    if (!id) return;

    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      const activity = activityMock.find((item) => item.id === Number(id));
      if (activity) {
        // 转换活动流程数据格式
        const activityProcessStr = activity.activityProcess
          ? activity.activityProcess
              .map(
                (item) =>
                  `${item.startTime}-${item.endTime} ${item.content}`,
              )
              .join('\n')
          : '';

        form.setFieldsValue({
          title: activity.title,
          target: activity.purpose,
          needFee: activity.needFee,
          fee: activity.fee,
          startTimeStamp: activity.startTimeStamp,
          endTimeStamp: activity.endTimeStamp,
          signUpEndTimeStamp: activity.registrationDeadline
            ? new Date(activity.registrationDeadline).getTime()
            : null,
          city: activity.location,
          addressDetail: activity.addressDetail,
          minNumber: activity.minNumber,
          maxNumber: activity.maxNumber,
          registrationConditions: activity.registrationConditions,
          content: activityProcessStr,
          mainImageUrl: activity.images?.join(','),
        });
      }
    } catch (error) {
      message.error('获取活动详情失败');
    } finally {
      setLoading(false);
    }
  };

  // 保存活动（使用 mock 数据）
  const handleSave = async (values: Activity) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 500));
      message.success(isEdit ? '活动修改成功' : '活动创建成功');
      navigate('/operation/activityList');
    } catch (error) {
      message.error(isEdit ? '活动修改失败' : '活动创建失败');
    }
  };

  // 处理返回操作
  const handleBack = () => {
    navigate('/operation/activityList');
  };

  useEffect(() => {
    if (isEdit) {
      fetchActivityDetail();
    }
  }, [id]);

  return (
    <PageContainer title={isEdit ? '编辑活动' : '发布新活动'} onBack={handleBack} loading={loading}>
      <Card>
        <ProForm<Activity>
          onFinish={handleSave}
          submitter={{
            searchConfig: {
              submitText: '发布活动',
              resetText: '重置',
            },
            render: (props, doms) => {
              return <Space>{doms}</Space>;
            },
          }}
          colProps={{ span: 12 }}
          layout="vertical"
          grid={true}
          rowProps={{
            gutter: [16, 16],
          }}
        >
          {/* 基本信息 */}
          <ProFormText
            name="title"
            label="活动标题"
            rules={[{ required: true, message: '请输入活动标题' }]}
            placeholder="请输入活动标题"
            colProps={{ span: 24 }}
          />

          <ProFormSelect
            name="target"
            label="活动目的"
            rules={[{ required: true, message: '请选择活动目的' }]}
            options={purposeOptions}
            placeholder="请选择活动目的"
            colProps={{ span: 12 }}
          />

          {/* 费用信息 */}
          <ProFormSwitch
            name="needFee"
            label="是否免费"
            checkedChildren="免费"
            unCheckedChildren="收费"
            initialValue={true}
            colProps={{ span: 12 }}
          />

          <ProForm.Item shouldUpdate>
            {(form) => {
              const isFree = form.getFieldValue('needFee');
              return !isFree ? (
                <Space direction="vertical" style={{ width: '100%' }}>
                  <ProFormDigit
                    name="fee"
                    label="费用金额"
                    rules={[{ required: true, message: '请输入费用金额' }]}
                    placeholder="请输入每人需要支付的费用"
                    fieldProps={{
                      prefix: '¥',
                      precision: 2,
                    }}
                    colProps={{ span: 12 }}
                  />
                  {/* <ProFormTextArea
                    name="feeDetail"
                    label="费用明细"
                    placeholder="请输入费用明细说明"
                    fieldProps={{
                      rows: 3,
                    }}
                    colProps={{ span: 12 }}
                  /> */}
                </Space>
              ) : null;
            }}
          </ProForm.Item>

          {/* 时间信息 */}
          <ProFormDateTimePicker
            name="startTimeStamp"
            label="活动开始时间"
            rules={[{ required: true, message: '请选择活动开始时间' }]}
            fieldProps={{
              style: { width: '100%' },
              showTime: true,
            }}
            colProps={{ span: 8 }}
          />

          <ProFormDateTimePicker
            name="endTimeStamp"
            label="活动结束时间"
            rules={[{ required: true, message: '请选择活动结束时间' }]}
            fieldProps={{
              style: { width: '100%' },
              showTime: true,
            }}
            colProps={{ span: 8 }}
          />

          <ProFormDateTimePicker
            name="signUpEndTimeStamp"
            label="报名截止时间"
            rules={[{ required: true, message: '请选择报名截止时间' }]}
            fieldProps={{
              style: { width: '100%' },
              showTime: true,
            }}
            colProps={{ span: 8 }}
          />

          {/* 地点信息 */}
          <ProFormText
            name="city"
            label="活动地点"
            rules={[{ required: true, message: '请输入活动地点' }]}
            placeholder="请输入活动地点"
            colProps={{ span: 12 }}
          />

          <ProFormTextArea
            name="addressDetail"
            label="详细地址"
            placeholder="请输入详细地址（支持短信模板）"
            fieldProps={{
              rows: 3,
            }}
            colProps={{ span: 12 }}
          />

          {/* 人数信息 */}
          <ProFormDigit
            name="minNumber"
            label="最少人数"
            rules={[{ required: true, message: '请输入最少人数' }]}
            placeholder="最少人数"
            fieldProps={{
              min: 1,
            }}
            colProps={{ span: 12 }}
          />

          <ProFormDigit
            name="maxNumber"
            label="最多人数"
            rules={[{ required: true, message: '请输入最多人数' }]}
            placeholder="最多人数"
            fieldProps={{
              min: 1,
            }}
            colProps={{ span: 12 }}
          />

          {/* 报名条件 */}
          <ProFormTextArea
            name="registrationConditions"
            label="报名条件"
            rules={[{ required: true, message: '请输入报名条件' }]}
            placeholder="请输入报名条件"
            fieldProps={{
              rows: 4,
            }}
            colProps={{ span: 24 }}
          />

          {/* 活动流程 */}
          <ProFormTextArea
            name="content"
            label="活动流程"
            rules={[{ required: true, message: '请输入活动流程' }]}
            placeholder="请按以下格式输入活动流程：&#10;14:00-15:00 开场介绍&#10;15:00-16:00 互动环节&#10;16:00-17:00 总结分享"
            fieldProps={{
              rows: 6,
            }}
            colProps={{ span: 24 }}
            extra="提示：请按时间顺序描述活动流程，每行一个时间段"
          />

          {/* 活动图片 */}
          <ProFormTextArea
            name="mainImageUrl"
            label="活动图片"
            rules={[{ required: true, message: '请上传活动图片' }]}
            placeholder="请输入图片URL（支持多张，用逗号分隔）"
            fieldProps={{
              rows: 3,
            }}
            colProps={{ span: 24 }}
            extra="提示：请上传3张活动图片，图片URL用逗号分隔"
          />
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default ActivityCreatePage;
