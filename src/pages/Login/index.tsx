import { authLogin } from '@/services/admin/auth';
import { history } from '@umijs/max';
import { Button, Card, Form, Input, message } from 'antd';
import { useEffect } from 'react';
import styles from './index.less';

const Login: React.FC = () => {
  const [form] = Form.useForm();

  useEffect(() => {
    // 如果已经登录，跳转到首页
    // const token = localStorage.getItem('token');
    // if (token) {
    //   history.push('/assetsManagement/assetSystem');
    // }
  }, []);

  const handleLogin = async (values: {
    username: string;
    password: string;
  }) => {
    try {
      const res = await authLogin({
        username: values.username,
        password: values.password,
      });
      if (res.data?.token) {
        localStorage.setItem('token', res.data.token);
        message.success('登录成功');
        history.push('/assetsManagement/assetSystem');
      } else {
        message.error('登录失败，请检查用户名和密码');
      }
    } catch (error: any) {
      message.error(error?.message || '登录失败，请稍后重试');
    }
  };

  return (
    <div className={styles.loginContainer}>
      <Card className={styles.loginCard} title="缘拾管理系统">
        <Form
          form={form}
          name="login"
          onFinish={handleLogin}
          layout="vertical"
          initialValues={{
            username: 'admin',
            password: '123456',
          }}
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" size="large" />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
