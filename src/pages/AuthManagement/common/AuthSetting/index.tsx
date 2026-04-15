import type { DepartmentInfo, MemberInfo } from '@/types/asset';
import { departmentMock } from '@/mock';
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
    permsJson: {
      asset: {
        assetSystem: { view: true, edit: true },
      },
      offlineActivity: {
        activityList: { view: true, edit: true },
        messageList: { view: true, edit: true },
      },
      message: {
        openCities: { view: true, edit: true },
      },
      report: {
        reportList: { view: true, edit: true },
      },
      user: {
        userDataGeneration: { view: true, edit: true },
      },
    },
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
    permsJson: {
      offlineActivity: {
        activityList: { view: true, edit: true },
        messageList: { view: true, edit: false },
      },
      message: {
        openCities: { view: true, edit: true },
      },
    },
  },
];

// 部门详细 mock 数据（带权限信息）
const departmentDetailMock: DepartmentInfo[] = [
  {
    id: 1,
    name: '管理员',
    functionDescription: '系统管理员，拥有所有权限',
    status: 1,
    createTime: '2024-01-01 10:00:00',
    permsJson: {
      asset: {
        assetSystem: { view: true, edit: true },
      },
      offlineActivity: {
        activityList: { view: true, edit: true },
        messageList: { view: true, edit: true },
      },
      message: {
        openCities: { view: true, edit: true },
      },
      report: {
        reportList: { view: true, edit: true },
      },
      user: {
        userDataGeneration: { view: true, edit: true },
      },
    },
  },
  {
    id: 2,
    name: '运营部',
    functionDescription: '负责活动管理和用户运营',
    status: 1,
    createTime: '2024-01-02 14:30:00',
    permsJson: {
      offlineActivity: {
        activityList: { view: true, edit: true },
        messageList: { view: true, edit: false },
      },
      message: {
        openCities: { view: true, edit: true },
      },
    },
  },
  {
    id: 3,
    name: '市场部',
    functionDescription: '负责市场推广和营销活动',
    status: 1,
    createTime: '2024-01-03 09:15:00',
    permsJson: {
      user: {
        userDataGeneration: { view: true, edit: true },
      },
    },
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

  // 获取部门详情（使用 mock 数据）
  const getDepartmentByIdMock = (id: string) => {
    return departmentDetailMock.find((item) => item.id === Number(id)) || {
      id: Number(id),
      name: '未知部门',
      functionDescription: '',
      status: 1,
      createTime: '',
      permsJson: {},
    };
  };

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
      permsJson: {},
    };
  };

  useEffect(() => {
    const fetchInitialDepartmentData = async () => {
      try {
        // 模拟 API 延迟
        await new Promise((resolve) => setTimeout(resolve, 300));
        // 使用 mock 数据
        const data = getDepartmentByIdMock(
          matchDepartment?.params?.id as string,
        );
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
        // 模拟 API 延迟
        await new Promise((resolve) => setTimeout(resolve, 300));
        // 使用 mock 数据
        const data = getMemberByIdMock(matchMember?.params?.id as string);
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

  // 保存权限设置（使用 mock 数据）
  const handleSave = async () => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('保存成功');
      if (!!matchDepartment) {
        navigate('/authManagement/department');
      } else if (!!matchMember) {
        navigate('/authManagement/member');
      }
    } catch (e) {
      message.error('保存失败');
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
