import reviewMock, { ReviewMockItem } from './reviews';

export interface ReportMockItem {
  id: number;
  reporterUserId: string;
  reporterUser: {
    id: number;
    userId: string;
    userName: string;
    city: string;
    age: number;
    avatar: string;
    height: number;
    weight: number;
    professionFirstLevel: string;
    professionSecondLevel: string;
    monologue: string;
  };
  reportedUserId: string;
  reportedUser: {
    id: number;
    userId: string;
    userName: string;
    city: string;
    age: number;
    avatar: string;
    height: number;
    weight: number;
    professionFirstLevel: string;
    professionSecondLevel: string;
    monologue: string;
  };
  reportType: string;
  reportContent: string;
  reportReason: string;
  status: 'pending' | 'processed' | 'rejected' | 'ignored';
  createTime: string;
  updateTime: string;
}

export interface ActivityMockItem {
  id: number;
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
  activityProcess: Array<{
    startTime: string;
    endTime: string;
    content: string;
  }>;
  currentParticipants: number;
  images: string[];
  mainImageUrl: string;
  status: number;
  needFee: boolean;
  registeredCount: number;
  minNumber: number;
  maxNumber: number;
  startTimeStamp: number;
  endTimeStamp: number;
  createTime: string;
  updateTime: string;
  addressDetail: string;
  [prop: string]: any;
}

export interface DepartmentMockItem {
  id: number;
  name: string;
  functionDescription: string;
  status: number;
  createTime: string;
}

export interface AccountInfoMockItem {
  userId: string;
  balance: number;
}

export interface WithdrawMockItem {
  id: number;
  userId: string;
  amount: number;
  transactionNo: string;
  withdrawType: string;
  submitTime: string;
  status: string;
  approver?: string;
  approveTime?: string;
}

export interface ConsumeMockItem {
  id: number;
  consumeType: string;
  paymentMethod: string;
  amount: number;
  time: string;
}

export interface WithdrawDetailMockItem {
  id: number;
  amount: number;
  transactionNo: string;
  withdrawType: string;
  submitTime: string;
  status: string;
  rejectReason?: string;
  approver?: string;
  approveTime?: string;
}

const reportMock: ReportMockItem[] = [
  {
    id: 1,
    reporterUserId: 'U001',
    reporterUser: {
      id: 1001,
      userId: 'U001',
      userName: '张三',
      city: '北京',
      age: 28,
      avatar: 'https://picsum.photos/80/80?random=1',
      height: 175,
      weight: 70,
      professionFirstLevel: 'IT',
      professionSecondLevel: '软件工程师',
      monologue: '热爱生活，喜欢交朋友',
    },
    reportedUserId: 'U002',
    reportedUser: {
      id: 1002,
      userId: 'U002',
      userName: '李四',
      city: '上海',
      age: 25,
      avatar: 'https://picsum.photos/80/80?random=2',
      height: 165,
      weight: 55,
      professionFirstLevel: '教育',
      professionSecondLevel: '教师',
      monologue: '喜欢旅行和阅读',
    },
    reportType: '2',
    reportContent: '该用户发布了不适当的照片，违反了平台规定',
    reportReason: '暴力色情低俗',
    status: 'pending',
    createTime: '2024-01-15 10:30:00',
    updateTime: '2024-01-15 10:30:00',
  },
  {
    id: 2,
    reporterUserId: 'U003',
    reporterUser: {
      id: 1003,
      userId: 'U003',
      userName: '王五',
      city: '深圳',
      age: 32,
      avatar: 'https://picsum.photos/80/80?random=3',
      height: 180,
      weight: 80,
      professionFirstLevel: '金融',
      professionSecondLevel: '投资经理',
      monologue: '专注于投资领域',
    },
    reportedUserId: 'U004',
    reportedUser: {
      id: 1004,
      userId: 'U004',
      userName: '赵六',
      city: '广州',
      age: 29,
      avatar: 'https://picsum.photos/80/80?random=4',
      height: 170,
      weight: 65,
      professionFirstLevel: '医疗',
      professionSecondLevel: '医生',
      monologue: '医者仁心',
    },
    reportType: '4',
    reportContent: '该用户发布虚假信息，声称可以提供高额回报的投资机会',
    reportReason: '造谣诽谤',
    status: 'processed',
    createTime: '2024-01-14 15:45:00',
    updateTime: '2024-01-15 09:00:00',
  },
  {
    id: 3,
    reporterUserId: 'U005',
    reporterUser: {
      id: 1005,
      userId: 'U005',
      userName: '钱七',
      city: '杭州',
      age: 27,
      avatar: 'https://picsum.photos/80/80?random=5',
      height: 168,
      weight: 58,
      professionFirstLevel: '设计',
      professionSecondLevel: 'UI设计师',
      monologue: '用设计改变世界',
    },
    reportedUserId: 'U006',
    reportedUser: {
      id: 1006,
      userId: 'U006',
      userName: '孙八',
      city: '南京',
      age: 30,
      avatar: 'https://picsum.photos/80/80?random=6',
      height: 175,
      weight: 72,
      professionFirstLevel: '法律',
      professionSecondLevel: '律师',
      monologue: '维护正义',
    },
    reportType: '1',
    reportContent: '该用户发表了敏感政治言论',
    reportReason: '政治敏感',
    status: 'rejected',
    createTime: '2024-01-13 08:20:00',
    updateTime: '2024-01-13 14:30:00',
  },
  {
    id: 4,
    reporterUserId: 'U007',
    reporterUser: {
      id: 1007,
      userId: 'U007',
      userName: '周九',
      city: '成都',
      age: 26,
      avatar: 'https://picsum.photos/80/80?random=7',
      height: 172,
      weight: 68,
      professionFirstLevel: '媒体',
      professionSecondLevel: '记者',
      monologue: '记录真实',
    },
    reportedUserId: 'U008',
    reportedUser: {
      id: 1008,
      userId: 'U008',
      userName: '吴十',
      city: '重庆',
      age: 31,
      avatar: 'https://picsum.photos/80/80?random=8',
      height: 169,
      weight: 62,
      professionFirstLevel: '体育',
      professionSecondLevel: '健身教练',
      monologue: '健康生活',
    },
    reportType: '3',
    reportContent: '该用户在聊天中使用了不友善的语言，对我进行人身攻击',
    reportReason: '不友善的内容',
    status: 'pending',
    createTime: '2024-01-12 16:55:00',
    updateTime: '2024-01-12 16:55:00',
  },
];

const activityMock: ActivityMockItem[] = [
  {
    id: 1,
    title: '周末登山活动 - 香山公园',
    isFree: false,
    fee: 99,
    feeDetail: '包含保险和领队服务费',
    startTime: '2024-01-20 08:00:00',
    endTime: '2024-01-20 18:00:00',
    registrationDeadline: '2024-01-18 23:59:59',
    location: '香山公园',
    locationDetail: '东门集合',
    purpose: '户外运动、交友',
    minParticipants: 5,
    maxParticipants: 30,
    registrationConditions: '身体健康，适合户外运动',
    activityProcess: [
      {
        startTime: '08:00',
        endTime: '08:30',
        content: '集合签到，发放物资',
      },
      {
        startTime: '08:30',
        endTime: '12:00',
        content: '登山活动',
      },
      {
        startTime: '12:00',
        endTime: '13:30',
        content: '山顶休息、午餐',
      },
      {
        startTime: '13:30',
        endTime: '16:30',
        content: '下山活动',
      },
      {
        startTime: '16:30',
        endTime: '18:00',
        content: '活动总结，解散',
      },
    ],
    currentParticipants: 15,
    images: [
      'https://picsum.photos/400/300?random=11',
      'https://picsum.photos/400/300?random=12',
      'https://picsum.photos/400/300?random=13',
    ],
    mainImageUrl: 'https://picsum.photos/400/300?random=11',
    status: 1,
    needFee: true,
    registeredCount: 15,
    minNumber: 5,
    maxNumber: 30,
    startTimeStamp: 1705737600000,
    endTimeStamp: 1705773600000,
    createTime: '2024-01-10 10:00:00',
    updateTime: '2024-01-10 10:00:00',
    addressDetail: '北京市海淀区香山公园东门',
  },
  {
    id: 2,
    title: '读书会 - 深度探讨《百年孤独》',
    isFree: true,
    purpose: '阅读、交流',
    minParticipants: 3,
    maxParticipants: 15,
    registrationConditions: '对文学感兴趣',
    activityProcess: [
      {
        startTime: '19:00',
        endTime: '19:30',
        content: '签到、自我介绍',
      },
      {
        startTime: '19:30',
        endTime: '21:00',
        content: '主题分享与讨论',
      },
      {
        startTime: '21:00',
        endTime: '21:30',
        content: '自由交流',
      },
    ],
    currentParticipants: 8,
    images: [
      'https://picsum.photos/400/300?random=14',
      'https://picsum.photos/400/300?random=15',
    ],
    mainImageUrl: 'https://picsum.photos/400/300?random=14',
    status: 3,
    needFee: false,
    registeredCount: 8,
    minNumber: 3,
    maxNumber: 15,
    startTime: '2024-01-12 19:00:00',
    endTime: '2024-01-12 21:30:00',
    registrationDeadline: '2024-01-11 23:59:59',
    location: '星巴克咖啡（国贸店）',
    startTimeStamp: 1705074000000,
    endTimeStamp: 1705083000000,
    createTime: '2024-01-05 14:30:00',
    updateTime: '2024-01-13 09:00:00',
    addressDetail: '北京市朝阳区建国门外大街1号',
  },
  {
    id: 3,
    title: '健身训练课 - HIIT高强度间歇训练',
    isFree: false,
    fee: 199,
    feeDetail: '包含教练指导和场地费',
    startTime: '2024-01-25 19:00:00',
    endTime: '2024-01-25 20:30:00',
    registrationDeadline: '2024-01-24 18:00:00',
    location: '乐刻健身（中关村店）',
    locationDetail: '三楼多功能训练区',
    purpose: '健身、塑形',
    minParticipants: 6,
    maxParticipants: 20,
    registrationConditions: '无严重疾病，适合运动',
    activityProcess: [
      {
        startTime: '19:00',
        endTime: '19:15',
        content: '热身活动',
      },
      {
        startTime: '19:15',
        endTime: '20:00',
        content: 'HIIT训练',
      },
      {
        startTime: '20:00',
        endTime: '20:30',
        content: '拉伸放松',
      },
    ],
    currentParticipants: 12,
    images: [
      'https://picsum.photos/400/300?random=16',
      'https://picsum.photos/400/300?random=17',
    ],
    mainImageUrl: 'https://picsum.photos/400/300?random=16',
    status: 1,
    needFee: true,
    registeredCount: 12,
    minNumber: 6,
    maxNumber: 20,
    startTimeStamp: 1706180400000,
    endTimeStamp: 1706185800000,
    createTime: '2024-01-08 16:00:00',
    updateTime: '2024-01-08 16:00:00',
    addressDetail: '北京市海淀区中关村大街1号',
  },
];

const departmentMock: DepartmentMockItem[] = [
  {
    id: 1,
    name: '管理员',
    functionDescription: '系统管理员，拥有所有权限',
    status: 1,
    createTime: '2024-01-01 10:00:00',
  },
  {
    id: 2,
    name: '运营部',
    functionDescription: '负责活动管理和用户运营',
    status: 1,
    createTime: '2024-01-02 14:30:00',
  },
  {
    id: 3,
    name: '市场部',
    functionDescription: '负责市场推广和营销活动',
    status: 1,
    createTime: '2024-01-03 09:15:00',
  },
  {
    id: 4,
    name: '客服部',
    functionDescription: '处理用户咨询和投诉',
    status: 0,
    createTime: '2024-01-04 11:20:00',
  },
];

const accountMock: AccountInfoMockItem[] = [
  {
    userId: 'U001',
    balance: 1250.50,
  },
  {
    userId: 'U002',
    balance: 3200.00,
  },
  {
    userId: 'U003',
    balance: 500.25,
  },
];

const withdrawMock: WithdrawMockItem[] = [
  {
    id: 1,
    userId: 'U001',
    amount: 500.00,
    transactionNo: 'TX202401150001',
    withdrawType: 'wechat',
    submitTime: '2024-01-15 10:30:00',
    status: 'pending',
  },
  {
    id: 2,
    userId: 'U002',
    amount: 1000.00,
    transactionNo: 'TX202401140002',
    withdrawType: 'bank',
    submitTime: '2024-01-14 14:20:00',
    status: 'approved',
    approver: '管理员A',
    approveTime: '2024-01-15 09:15:00',
  },
  {
    id: 3,
    userId: 'U003',
    amount: 300.00,
    transactionNo: 'TX202401130003',
    withdrawType: 'wechat',
    submitTime: '2024-01-13 16:45:00',
    status: 'rejected',
    approver: '管理员B',
    approveTime: '2024-01-14 11:30:00',
  },
];

const consumeMock: ConsumeMockItem[] = [
  {
    id: 1,
    consumeType: '活动报名',
    paymentMethod: '余额',
    amount: 99.00,
    time: '2024-01-15 09:30:00',
  },
  {
    id: 2,
    consumeType: '会员充值',
    paymentMethod: '微信',
    amount: 100.00,
    time: '2024-01-14 15:20:00',
  },
  {
    id: 3,
    consumeType: '活动报名',
    paymentMethod: '余额',
    amount: 199.00,
    time: '2024-01-13 10:45:00',
  },
  {
    id: 4,
    consumeType: '退款',
    paymentMethod: '余额',
    amount: -50.00,
    time: '2024-01-12 16:30:00',
  },
];

const withdrawDetailMock: WithdrawDetailMockItem[] = [
  {
    id: 1,
    amount: 500.00,
    transactionNo: 'TX202401150001',
    withdrawType: 'wechat',
    submitTime: '2024-01-15 10:30:00',
    status: 'pending',
  },
  {
    id: 2,
    amount: 1000.00,
    transactionNo: 'TX202401140002',
    withdrawType: 'bank',
    submitTime: '2024-01-14 14:20:00',
    status: 'approved',
    approver: '管理员A',
    approveTime: '2024-01-15 09:15:00',
  },
  {
    id: 3,
    amount: 300.00,
    transactionNo: 'TX202401130003',
    withdrawType: 'wechat',
    submitTime: '2024-01-13 16:45:00',
    status: 'rejected',
    rejectReason: '账户异常，请联系客服',
    approver: '管理员B',
    approveTime: '2024-01-14 11:30:00',
  },
];

export {
  reportMock,
  activityMock,
  departmentMock,
  accountMock,
  withdrawMock,
  consumeMock,
  withdrawDetailMock,
  reviewMock,
};

export type {
  ReportMockItem,
  ActivityMockItem,
  DepartmentMockItem,
  AccountInfoMockItem,
  WithdrawMockItem,
  ConsumeMockItem,
  WithdrawDetailMockItem,
  ReviewMockItem,
};
