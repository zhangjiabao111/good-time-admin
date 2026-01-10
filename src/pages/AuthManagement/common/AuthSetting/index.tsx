import {
  getDepartmentById,
  updateDepartment,
} from '@/services/authManage/department';
import {
  addExtraPermissionForMember,
  getMemberById,
} from '@/services/authManage/member';
import type { DepartmentInfo, MemberInfo } from '@/types/asset';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useMatch, useNavigate } from '@umijs/max';
import {
  Button,
  Checkbox,
  CheckboxChangeEvent,
  message,
  Space,
  Spin,
} from 'antd';
import { useEffect, useState } from 'react';
import AuthSettingBlock from './AuthSettingBlock';

export interface AuthSettingConfig {
  title: string;
  key: string;
  settings: {
    settingKey: string;
    settingName: string;
  }[];
}

interface PermissionSetting {
  /*
   * 是否查看权限
   * null: 未设置
   * true: 有查看权限
   * false: 没有查看权限
   */
  view: boolean | null;
  edit: boolean | null;
}

interface AuthSettingVal {
  [key: string]: PermissionSetting;
}

// 权限JSON结构类型：{ [模块key]: { [设置key]: PermissionSetting } }
type PermsJsonStructure = {
  [moduleKey: string]: {
    [settingKey: string]: PermissionSetting;
  };
};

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
        settingKey: 'messageList',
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

// 将接口查询到的部门信息或成员信息中的权限信息提取出来,并转为AuthSettingVal state的格式
const departmentOrMemberInfo2AuthSettingVal = (
  data: DepartmentInfo | MemberInfo,
  defaultAuthVal: boolean | null,
) => {
  return Object.fromEntries(
    authSettingsConfig.flatMap((item) =>
      item.settings.map((setting) => [
        setting.settingKey,
        {
          view:
            data.permsJson?.[item.key]?.[setting.settingKey]?.view ??
            defaultAuthVal,
          edit:
            data.permsJson?.[item.key]?.[setting.settingKey]?.edit ??
            defaultAuthVal,
        },
      ]),
    ),
  );
};

const getPermsFromSetting = (authSettingVal: AuthSettingVal) =>
  authSettingsConfig.reduce((acc, item) => {
    acc[item.key] = item.settings.reduce((settingAcc, setting) => {
      settingAcc[setting.settingKey] = {
        view: authSettingVal[setting.settingKey].view,
        edit: authSettingVal[setting.settingKey].edit,
      };
      return settingAcc;
    }, {} as { [settingKey: string]: PermissionSetting });
    return acc;
  }, {} as PermsJsonStructure);

const AuthSetting: React.FC = () => {
  const navigate = useNavigate();

  const [authSettingVal, setAuthSettingVal] = useState<AuthSettingVal>(
    Object.fromEntries(
      authSettingsConfig.flatMap((item) =>
        item.settings.map((setting) => [
          setting.settingKey,
          { view: null, edit: null },
        ]),
      ),
    ) as AuthSettingVal,
  );

  const [departmentData, setDepartmentData] = useState<DepartmentInfo | null>(
    null,
  );

  const [memberData, setMemberData] = useState<MemberInfo | null>(null);

  const matchDepartment = useMatch(
    '/authManagement/department/authSetting/:id',
  );
  const matchMember = useMatch('/authManagement/member/authSetting/:id');

  const handleBack = () => {
    if (!!matchDepartment) {
      navigate('/authManagement/department');
    } else if (!!matchMember) {
      navigate('/authManagement/member');
    }
  };

  useEffect(() => {
    const fetchInitialDepartmentData = async () => {
      try {
        const res = await getDepartmentById(
          matchDepartment?.params?.id as string,
        );
        const data = res?.data;
        if (data) {
          setDepartmentData(data);
          setAuthSettingVal(departmentOrMemberInfo2AuthSettingVal(data, false));
        }
      } catch (e) {
        message.error('获取部门信息失败');
      }
    };

    const fetchInitialMemberData = async () => {
      try {
        const res = await getMemberById(matchMember?.params?.id as string);
        const data = res?.data;
        if (data) {
          setMemberData(data);
          setAuthSettingVal(departmentOrMemberInfo2AuthSettingVal(data, null));
        }
      } catch (e) {
        message.error('获取成员信息失败');
      }
    };

    if (!!matchDepartment) {
      fetchInitialDepartmentData();
    } else if (!!matchMember) {
      fetchInitialMemberData();
    }
  }, []);

  const handleChange = (
    settingKey: string,
    view: boolean | null,
    edit: boolean | null,
  ) => {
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
        // 理论上view 和 edit值有可能为null(未设置)，因此这里强判断===false
        authSettingVal[setting.settingKey].view === false &&
        authSettingVal[setting.settingKey].edit === false,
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
    if (!!matchDepartment) {
      try {
        const res = await updateDepartment({
          id: Number(matchDepartment?.params?.id),
          status: departmentData?.status ?? 1,
          name: departmentData?.name ?? '',
          permsJson: JSON.stringify(getPermsFromSetting(authSettingVal)),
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
    } else if (!!matchMember) {
      try {
        const res = await addExtraPermissionForMember(
          matchMember?.params?.id as string,
          getPermsFromSetting(authSettingVal),
        );
        if (res.code === 200) {
          message.success('保存成功');
          navigate('/authManagement/member');
        } else {
          message.error('保存失败');
        }
      } catch (e) {
        message.error('保存失败');
      }
    }
  };

  const isLoading = !departmentData && !memberData;

  return isLoading ? (
    <Spin />
  ) : (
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
            isSupportUnset={!!matchMember}
          />
        ))}
        <Space
          direction="vertical"
          align="center"
          style={{ width: '100%', padding: '16px 0' }}
        >
          {!!matchDepartment && (
            <Checkbox
              indeterminate={!isAllAuthSelected && !isAllAuthUnSelected}
              checked={isAllAuthSelected}
              onChange={onSelectAllChange}
            >
              选择全部
            </Checkbox>
          )}
          <Button type="primary" onClick={handleSave}>
            保存
          </Button>
        </Space>
      </ProCard>
    </PageContainer>
  );
};

export default AuthSetting;
