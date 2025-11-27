// src/components/UserDataModal.jsx
import { ProFormSelect } from '@ant-design/pro-components';
import { request } from '@umijs/max';
import { Col, Form, InputNumber, Modal, Row } from 'antd';
import React from 'react';
/**
 * Request
 */
export interface Request {
  /**
   * 地区
   */
  city: string;
  /**
   * 个数
   */
  count: number;
  /**
   * 结束年龄
   */
  endAge?: number;
  /**
   * 1 男 2 女
   */
  gender: string;
  /**
   * 开始年龄
   */
  startAge?: number;
  [property: string]: any;
}
const UserDataModal = ({ visible, onClose }: any) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  // 预定义的城市列表（使用区号）
  const CITY_OPTIONS = [
    { label: '北京 (010)', value: '010', name: '北京' },
    { label: '上海 (021)', value: '021', name: '上海' },
    { label: '广州 (020)', value: '020', name: '广州' },
    { label: '深圳 (0755)', value: '0755', name: '深圳' },
    { label: '杭州 (0571)', value: '0571', name: '杭州' },
    { label: '南京 (025)', value: '025', name: '南京' },
    { label: '苏州 (0512)', value: '0512', name: '苏州' },
    { label: '成都 (028)', value: '028', name: '成都' },
    { label: '重庆 (023)', value: '023', name: '重庆' },
    { label: '武汉 (027)', value: '027', name: '武汉' },
    { label: '西安 (029)', value: '029', name: '西安' },
    { label: '天津 (022)', value: '022', name: '天津' },
    { label: '青岛 (0532)', value: '0532', name: '青岛' },
    { label: '大连 (0411)', value: '0411', name: '大连' },
    { label: '厦门 (0592)', value: '0592', name: '厦门' },
    { label: '福州 (0591)', value: '0591', name: '福州' },
    { label: '济南 (0531)', value: '0531', name: '济南' },
    { label: '郑州 (0371)', value: '0371', name: '郑州' },
    { label: '长沙 (0731)', value: '0731', name: '长沙' },
    { label: '南昌 (0791)', value: '0791', name: '南昌' },
    { label: '合肥 (0551)', value: '0551', name: '合肥' },
    { label: '石家庄 (0311)', value: '0311', name: '石家庄' },
    { label: '太原 (0351)', value: '0351', name: '太原' },
    { label: '呼和浩特 (0471)', value: '0471', name: '呼和浩特' },
    { label: '沈阳 (024)', value: '024', name: '沈阳' },
    { label: '长春 (0431)', value: '0431', name: '长春' },
    { label: '哈尔滨 (0451)', value: '0451', name: '哈尔滨' },
    { label: '昆明 (0871)', value: '0871', name: '昆明' },
    { label: '贵阳 (0851)', value: '0851', name: '贵阳' },
    { label: '南宁 (0771)', value: '0771', name: '南宁' },
    { label: '海口 (0898)', value: '0898', name: '海口' },
    { label: '兰州 (0931)', value: '0931', name: '兰州' },
    { label: '西宁 (0971)', value: '0971', name: '西宁' },
    { label: '银川 (0951)', value: '0951', name: '银川' },
    { label: '乌鲁木齐 (0991)', value: '0991', name: '乌鲁木齐' },
    { label: '拉萨 (0891)', value: '0891', name: '拉萨' },
  ];
  const API_BASE_URL = 'http://localhost:18085';
  // 处理表单提交
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      console.log('表单验证成功:', values);

      request<Request>(`${API_BASE_URL}/boss/user/data/gen`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        data: {
          city: values.city,
          count: values.count,
          gender: values.gender,
          startAge: values.ageRange.min,
          endAge: values.ageRange.max,
        },
      })
        // fetch(`${API_BASE_URL}/boss/user/data/gen`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     // 'User-Agent': 'Apifox/1.0.0 (https://apifox.com)',
        //     'Accept': 'application/json, text/plain, */*',
        //     // 'Host': '115.190.230.219:18085',
        //     // 'Connection': 'keep-alive',
        //   },
        //   body: JSON.stringify({
        //     "count": 1,
        //     "gender": 1,
        //     "city": "厦安市",
        //     "startAge": 13,
        //     "endAge": 25
        //   })
        // })
        .then((res) => {
          console.log('success' + res);
          Modal.success({
            title: '成功',
            content: '用户数据生成成功！',
          });
          form.resetFields();
          onClose();
        })
        .catch((err) => {
          console.log('failed' + err);
          Modal.error({
            title: '失败',
            content: '用户数据生成失败！',
          });
        });
    } catch (error) {
      console.log('表单验证失败:', error);
    } finally {
      setLoading(false);
      const currentDomain = window.location.hostname; // 域名
      const currentPort = window.location.port; // 端口
      const currentProtocol = window.location.protocol; // 协议 (http: 或 https:)
      const fullOrigin = window.location.origin; // 完整源 (协议+域名+端口)
      console.log('协议:', currentProtocol);
      console.log('当前域名:', currentDomain);
      console.log('当前端口:', currentPort);
      console.log('完整地址:', fullOrigin);
    }
  };

  // 关闭模态框
  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="生成用户数据"
      visible={visible}
      onOk={handleSubmit}
      onCancel={handleClose}
      confirmLoading={loading}
      okText="生成"
      cancelText="取消"
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          gender: 1,
          city: '0571',
          ageRange: { min: 18, max: 60 },
          count: 10,
        }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="gender"
              label="性别"
              rules={[{ required: true, message: '请选择性别' }]}
            >
              <ProFormSelect
                options={[
                  { label: '男', value: 1 },
                  { label: '女', value: 0 },
                ]}
                placeholder="请选择性别"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="count"
              label="生成数量"
              rules={[{ required: true, message: '请输入生成数量' }]}
            >
              <InputNumber
                min={1}
                max={1000}
                placeholder="请输入生成数量"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="city"
          label="所在地区"
          rules={[{ required: true, message: '请选择地区' }]}
        >
          <ProFormSelect
            name="city"
            rules={[{ required: true, message: '请选择城市' }]}
            placeholder="请选择城市"
            options={CITY_OPTIONS}
            fieldProps={{
              showSearch: true,
              filterOption: (input: string, option: any) =>
                (option?.label ?? '')
                  .toLowerCase()
                  .includes(input.toLowerCase()),
            }}
            colProps={{ span: 12 }}
          />
        </Form.Item>

        <Form.Item
          name="ageRange"
          label="年龄范围"
          rules={[
            { required: true, message: '请输入年龄范围' },
            {
              validator: (_, value) => {
                if (!value || value.min >= value.max) {
                  return Promise.reject(new Error('最小年龄必须小于最大年龄'));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Row gutter={8}>
            <Col span={10}>
              <Form.Item name={['ageRange', 'min']} noStyle>
                <InputNumber
                  min={1}
                  max={100}
                  placeholder="最小年龄"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={4} style={{ textAlign: 'center', lineHeight: '32px' }}>
              至
            </Col>
            <Col span={10}>
              <Form.Item name={['ageRange', 'max']} noStyle>
                <InputNumber
                  min={1}
                  max={100}
                  placeholder="最大年龄"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserDataModal;
