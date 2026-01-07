import { ProCard } from '@ant-design/pro-components';
import { Checkbox } from 'antd';
import './index.less';
const CheckboxGroup = Checkbox.Group;

interface Setting {
  settingKey: string;
  settingName: string;
  view: boolean;
  edit: boolean;
}

interface AuthSettingBlockProps {
  title: string;
  settings: Setting[];
  onChange: (settingKey: string, view: boolean, edit: boolean) => void;
}

const AuthSettingBlock: React.FC<AuthSettingBlockProps> = (props) => {
  const { title, settings, onChange } = props;
  const options = ['查看', '编辑'];

  return (
    <ProCard title={title} bordered type="inner" className="auth-setting-block">
      {settings.map((setting) => {
        const value = [];
        if (setting.view) {
          value.push(options[0]);
        }
        if (setting.edit) {
          value.push(options[1]);
        }
        return (
          <div key={setting.settingKey}>
            <span className="auth-setting-block-label">
              {setting.settingName}:
            </span>
            <CheckboxGroup
              options={options}
              value={value}
              onChange={(val) =>
                onChange(
                  setting.settingKey,
                  val.includes(options[0]),
                  val.includes(options[1]),
                )
              }
            />
          </div>
        );
      })}
    </ProCard>
  );
};

export default AuthSettingBlock;
