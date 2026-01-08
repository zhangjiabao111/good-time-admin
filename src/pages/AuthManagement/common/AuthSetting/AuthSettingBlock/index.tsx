import { ProCard } from '@ant-design/pro-components';
import { Checkbox, Select } from 'antd';
import './index.less';
const CheckboxGroup = Checkbox.Group;

interface Setting {
  settingKey: string;
  settingName: string;
  view: boolean | null;
  edit: boolean | null;
}

interface AuthSettingBlockProps {
  title: string;
  settings: Setting[];
  onChange: (
    settingKey: string,
    view: boolean | null,
    edit: boolean | null,
  ) => void;
  isSupportUnset: boolean; // 是否支持权限有未设置状态
}

const AuthSettingBlock: React.FC<AuthSettingBlockProps> = (props) => {
  const { title, settings, onChange, isSupportUnset } = props;

  const selectOptions = [
    { label: '允许', value: true },
    { label: '禁止', value: false },
    { label: '未设置', value: null },
  ];

  const permissionTypes = [
    { key: 'view' as const, label: '查看' },
    { key: 'edit' as const, label: '编辑' },
  ];

  return (
    <ProCard title={title} bordered type="inner" className="auth-setting-block">
      {settings.map((setting) => (
        <div key={setting.settingKey} className="auth-setting-block-item">
          <span className="auth-label">{setting.settingName}:</span>
          {isSupportUnset ? (
            <div className="auth-select-container">
              {permissionTypes.map(({ key, label }) => (
                <div key={key} className="auth-select-item">
                  <span className="permission-label">{label}:</span>
                  <Select
                    size="small"
                    style={{ width: 80 }}
                    options={selectOptions}
                    value={setting[key]}
                    onChange={(value: boolean | null) => {
                      const newView = key === 'view' ? value : setting.view;
                      const newEdit = key === 'edit' ? value : setting.edit;
                      onChange(setting.settingKey, newView, newEdit);
                    }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <CheckboxGroup
              options={['查看', '编辑']}
              value={[
                ...(setting.view ? ['查看'] : []),
                ...(setting.edit ? ['编辑'] : []),
              ]}
              onChange={(val) =>
                onChange(
                  setting.settingKey,
                  val.includes('查看'),
                  val.includes('编辑'),
                )
              }
            />
          )}
        </div>
      ))}
    </ProCard>
  );
};

export default AuthSettingBlock;
