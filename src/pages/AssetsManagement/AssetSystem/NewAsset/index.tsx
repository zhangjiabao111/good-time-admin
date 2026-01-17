import { ASSET_SUB_TYPE_OPTIONS, ASSET_TYPE_OPTIONS } from '@/constants';
import { postAdd } from '@/services/admin/bosszichanzhifumokuai';
import { postBatchUpload } from '@/services/user/batchUpload';
import type { CreateAssetParams } from '@/types/asset';
import { UploadOutlined } from '@ant-design/icons';
import {
  PageContainer,
  ProForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Card, Image, message, Modal, Progress, Space, Upload } from 'antd';
import { useCallback, useState } from 'react';
/**
 * 新建资产页面
 * 提供资产创建表单和相关验证
 */
const NewAsset: React.FC = () => {
  const navigate = useNavigate();

  // 自定义上传相关状态
  const [fileList, setFileList] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  // 处理表单提交
  const handleSubmit = useCallback(
    async (values: CreateAssetParams) => {
      try {
        console.log('表单数据:', values);

        // 转换数据格式以匹配API要求
        const apiData = {
          ...values,
          subType: values.subType as any, // 临时类型转换
          logoUrl: fileList[0]?.url || fileList[0]?.response, // 使用上传的图片URL
        };

        // 调用API创建资产
        await postAdd(apiData);

        message.success('资产创建成功！');
        navigate('/AssetsManagement/AssetSystem');
      } catch (error) {
        message.error('创建失败，请重试');
        console.error('创建资产失败:', error);
      }
    },
    [navigate, fileList],
  );

  // 处理返回操作
  const handleBack = useCallback(() => {
    navigate('/AssetsManagement/AssetSystem');
  }, [navigate]);

  // 文件上传前的验证
  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('只能上传图片文件！');
      return false;
    }

    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('图片大小不能超过 2MB！');
      return false;
    }

    return true;
  };

  // 自定义上传处理
  const customRequest = async (options: any) => {
    const { file, onSuccess, onError } = options;

    if (!beforeUpload(file)) {
      onError(new Error('文件验证失败'));
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // 模拟上传进度
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      // 使用FormData格式上传文件
      const formData = new FormData();
      formData.append('files', file);

      // 调用批量上传API
      const response = await postBatchUpload(formData);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (response && response.length > 0) {
        onSuccess(response[0]);
        message.success('文件上传成功！');
      } else {
        throw new Error('上传失败');
      }
    } catch (error) {
      console.error('上传失败:', error);
      onError(error);
      message.error('文件上传失败，请重试');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  // 文件列表变化处理
  const handleChange = (info: any) => {
    setFileList(info.fileList);
  };

  // 预览图片
  const handlePreview = (file: any) => {
    setPreviewImage(file.url || file.thumbUrl);
    setPreviewVisible(true);
  };

  return (
    <PageContainer title="新建资产" onBack={handleBack}>
      <Card>
        <ProForm<CreateAssetParams>
          onFinish={handleSubmit}
          submitter={{
            searchConfig: {
              submitText: '创建资产',
              resetText: '重置',
            },
            render: (props, doms) => {
              return <Space>{doms}</Space>;
            },
          }}
          colProps={{ span: 10 }}
          layout="vertical"
          grid={true}
          rowProps={{
            gutter: [16, 16],
          }}
        >
          <ProFormText
            name="name"
            label="资产名称"
            rules={[
              { required: true, message: '请输入资产名称' },
              { max: 50, message: '资产名称不能超过50个字符' },
            ]}
            placeholder="请输入资产名称"
          />

          <ProFormSelect
            name="type"
            label="资产主类型"
            options={ASSET_TYPE_OPTIONS}
            rules={[{ required: true, message: '请选择资产主类型' }]}
            placeholder="请选择资产主类型"
            fieldProps={{
              onChange: (value) => {
                // 当主类型改变时，可以清空子类型选择
                console.log('主类型改变:', value);
              },
            }}
          />

          <ProFormSelect
            name="subType"
            label="资产子类型"
            dependencies={['type']}
            request={async (params) => {
              const { type } = params;
              if (
                type &&
                ASSET_SUB_TYPE_OPTIONS[
                  type as keyof typeof ASSET_SUB_TYPE_OPTIONS
                ]
              ) {
                return ASSET_SUB_TYPE_OPTIONS[
                  type as keyof typeof ASSET_SUB_TYPE_OPTIONS
                ];
              }
              return [];
            }}
            rules={[{ required: true, message: '请选择资产子类型' }]}
            placeholder="请选择资产子类型"
          />

          <ProFormDigit
            name="price"
            label="价格（元）"
            min={0.01}
            precision={2}
            rules={[
              { required: true, message: '请输入价格' },
              {
                type: 'number',
                min: 0.01,
                message: '价格必须大于0.01元',
              },
              {
                validator: (_, value) => {
                  if (value && value <= 0) {
                    return Promise.reject(new Error('价格必须大于0'));
                  }
                  if (value && !/^\d+(\.\d{1,2})?$/.test(value.toString())) {
                    return Promise.reject(
                      new Error('价格格式不正确，最多保留2位小数'),
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
            placeholder="请输入价格"
            fieldProps={{
              addonAfter: '元',
            }}
            extra="后端将以分为单位存储"
          />

          <ProFormDigit
            name="minNum"
            label="单次最少可购买数量"
            min={1}
            rules={[
              { required: true, message: '请输入最少购买数量' },
              {
                type: 'number',
                min: 1,
                message: '最少购买数量不能小于1',
              },
              {
                validator: (_, value) => {
                  if (value && value < 1) {
                    return Promise.reject(
                      new Error('最少购买数量必须大于等于1'),
                    );
                  }
                  if (value && !Number.isInteger(value)) {
                    return Promise.reject(new Error('购买数量必须为整数'));
                  }
                  return Promise.resolve();
                },
              },
            ]}
            placeholder="请输入最少购买数量"
          />

          <ProFormDigit
            name="maxNum"
            label="单次最多可购买数量"
            min={1}
            rules={[
              { required: true, message: '请输入最多购买数量' },
              {
                type: 'number',
                min: 1,
                message: '最多购买数量不能小于1',
              },
              {
                validator: (_, value) => {
                  if (value && value < 1) {
                    return Promise.reject(
                      new Error('最多购买数量必须大于等于1'),
                    );
                  }
                  if (value && !Number.isInteger(value)) {
                    return Promise.reject(new Error('购买数量必须为整数'));
                  }
                  return Promise.resolve();
                },
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const minNum = getFieldValue('minNum');
                  if (value && minNum && value < minNum) {
                    return Promise.reject(
                      new Error('最多购买数量不能小于最少购买数量'),
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
            placeholder="请输入最多购买数量"
            dependencies={['minNum']}
            fieldProps={{
              onChange: (value) => {
                console.log('最多购买数量:', value);
              },
            }}
          />

          <ProForm.Item
            name="logoUrl"
            label="资产Logo"
            rules={[{ required: true, message: '请上传资产Logo' }]}
            colProps={{ span: 24 }}
            extra="支持jpg、png格式，建议尺寸50x50px，文件大小不超过2MB"
          >
            <Upload
              customRequest={customRequest}
              onChange={handleChange}
              fileList={fileList}
              listType="picture-card"
              onPreview={handlePreview}
              accept="image/*"
              maxCount={1}
              showUploadList={{
                showPreviewIcon: true,
                showRemoveIcon: true,
                showDownloadIcon: false,
              }}
              disabled={uploading}
            >
              {fileList.length >= 1 ? null : (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>点击上传</div>
                </div>
              )}
            </Upload>
            {uploading && (
              <div style={{ marginTop: 8 }}>
                <Progress percent={uploadProgress} size="small" />
              </div>
            )}
          </ProForm.Item>

          <ProFormDigit
            name="validDays"
            label="有效时长（天）"
            min={0}
            rules={[
              { required: true, message: '请输入有效时长' },
              { type: 'number', min: 0, message: '有效时长不能小于0' },
            ]}
            placeholder="请输入有效时长"
            fieldProps={{
              addonAfter: '天',
            }}
            extra="输入0表示永久有效"
          />

          <ProFormTextArea
            name="description"
            label="资产描述"
            colProps={{ span: 24 }}
            rules={[
              { required: true, message: '请输入资产描述' },
              { max: 500, message: '资产描述不能超过500个字符' },
            ]}
            placeholder="请输入资产描述"
            fieldProps={{
              rows: 4,
              showCount: true,
              maxLength: 500,
            }}
          />
        </ProForm>
      </Card>

      {/* 图片预览Modal */}
      <Modal
        open={previewVisible}
        title="图片预览"
        footer={null}
        onCancel={() => setPreviewVisible(false)}
        width={600}
        centered
      >
        <Image alt="预览图片" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </PageContainer>
  );
};

export default NewAsset;
