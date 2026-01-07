import { getDepartmentById, putUpdate } from '@/services/authManage/department';
import type { DepartmentInfo } from '@/types/asset';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useMatch, useNavigate } from '@umijs/max';
import { Button, Checkbox, CheckboxChangeEvent, Space, message } from 'antd';
import { useEffect, useState } from 'react';
import AuthSettingBlock from './AuthSettingBlock';

interface AuthSettingConfig {
  title: string;
  key: string;
  settings: {
    settingKey: string;
    settingName: string;
  }[];
}

interface AuthSettingVal {
  [key: string]: {
    view: boolean;
    edit: boolean;
  };
}

const authSettingsConfig: AuthSettingConfig[] = [
  {
    title: '资产管理',
    key: 'asset',
    settings: [
      {
        settingKey: 'assetSystem',
        settingName: '资产系统',
      },
    ],
  },
  {
    title: '线下活动',
    key: 'offlineActivity',
    settings: [
      {
        settingKey: 'activityList',
        settingName: '活动列表',
      },
      {
        settingKey: 'openCities',
        settingName: '开放活动城市',
      },
    ],
  },
  {
    title: '消息管理',
    key: 'message',
    settings: [
      {
        settingKey: 'openCities',
        settingName: '消息列表',
      },
    ],
  },
  {
    title: '举报管理',
    key: 'report',
    settings: [
      {
        settingKey: 'reportList',
        settingName: '举报列表',
      },
    ],
  },
  {
    title: '用户管理',
    key: 'user',
    settings: [
      {
        settingKey: 'userDataGeneration',
        settingName: '用户数据生成',
      },
    ],
  },
];

const AuthSetting: React.FC = () => {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate('/authManagement/department');
  };

  const [authSettingVal, setAuthSettingVal] = useState<AuthSettingVal>(
    Object.fromEntries(
      authSettingsConfig.flatMap((item) =>
        item.settings.map((setting) => [
          setting.settingKey,
          { view: false, edit: false },
        ]),
      ),
    ) as AuthSettingVal,
  );

  const [departmentData, setDepartmentData] = useState<DepartmentInfo | null>(
    null,
  );

  const match = useMatch('/authManagement/department/authSetting/:id');

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const res = await getDepartmentById(match?.params?.id as string);
        const data = res?.data;
        if (data) {
          setDepartmentData(data);
          setAuthSettingVal(
            Object.fromEntries(
              authSettingsConfig.flatMap((item) =>
                item.settings.map((setting) => [
                  setting.settingKey,
                  {
                    view:
                      data.permsJson?.[item.key]?.[setting.settingKey]?.view ||
                      false,
                    edit:
                      data.permsJson?.[item.key]?.[setting.settingKey]?.edit ||
                      false,
                  },
                ]),
              ),
            ),
          );
        }
      } catch (e) {
        message.error('获取部门信息失败');
      }
    };
    fetchInitialData();
  }, []);

  const handleChange = (settingKey: string, view: boolean, edit: boolean) => {
    setAuthSettingVal((prev) => {
      return {
        ...prev,
        [settingKey]: {
          view,
          edit,
        },
      };
    });
  };

  const isAllAuthSelected = authSettingsConfig.every((item) =>
    item.settings.every(
      (setting) =>
        authSettingVal[setting.settingKey].view &&
        authSettingVal[setting.settingKey].edit,
    ),
  );

  const isAllAuthUnSelected = authSettingsConfig.every((item) =>
    item.settings.every(
      (setting) =>
        !authSettingVal[setting.settingKey].view &&
        !authSettingVal[setting.settingKey].edit,
    ),
  );

  const onSelectAllChange = (e: CheckboxChangeEvent) => {
    const checked = e.target.checked;
    setAuthSettingVal((prev) => {
      return Object.fromEntries(
        Object.keys(prev).map((settingKey) => [
          settingKey,
          { view: checked, edit: checked },
        ]),
      ) as AuthSettingVal;
    });
  };

  const handleSave = async () => {
    try {
      const res = await putUpdate({
        id: Number(match?.params?.id),
        status: departmentData?.status ?? 1,
        name: departmentData?.name ?? '',
        // permsJson: departmentData?.permsJson ?? {},
        permsJson: JSON.stringify(
          authSettingsConfig.reduce((acc, item) => {
            acc[item.key] = item.settings.reduce((settingAcc, setting) => {
              settingAcc[setting.settingKey] = {
                view: authSettingVal[setting.settingKey].view,
                edit: authSettingVal[setting.settingKey].edit,
              };
              return settingAcc;
            }, {} as { [key: string]: { view: boolean; edit: boolean } });
            return acc;
          }, {} as { [key: string]: { [key: string]: { view: boolean; edit: boolean } } }),
        ),
      });
      if (res.code === 200) {
        message.success('保存成功');
        navigate('/authManagement/department');
      } else {
        message.error('保存失败');
      }
    } catch (e) {
      message.error('保存失败');
    }
  };

  return (
    <PageContainer
      title="权限设置"
      onBack={handleBack}
      className="auth-setting-container"
    >
      <ProCard direction="column">
        {authSettingsConfig.map((item) => (
          <AuthSettingBlock
            key={item.title}
            title={item.title}
            settings={item.settings.map((setting) => ({
              ...setting,
              view: authSettingVal[setting.settingKey].view,
              edit: authSettingVal[setting.settingKey].edit,
            }))}
            onChange={handleChange}
          />
        ))}
        <Space
          direction="vertical"
          align="center"
          style={{ width: '100%', padding: '16px 0' }}
        >
          <Checkbox
            indeterminate={!isAllAuthSelected && !isAllAuthUnSelected}
            checked={isAllAuthSelected}
            onChange={onSelectAllChange}
          >
            选择全部
          </Checkbox>
          <Button type="primary" onClick={handleSave}>
            保存
          </Button>
        </Space>
      </ProCard>
    </PageContainer>
  );
};

export default AuthSetting;
