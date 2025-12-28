export interface ReviewMockItem {
  id: number;
  activityId: number;
  userId?: string;
  userName?: string;
  status?: string;
  scores?: {
    total?: number;
    item?: number;
    atmosphere?: number;
    duration?: number;
    cost?: number;
    people?: number;
  };
  text?: string;
  images?: string[];
  leaderScore?: number;
  leaderText?: string;
  leaderReply?: string;
  operator?: string;
}

const reviewMock: ReviewMockItem[] = [
  {
    id: 101,
    activityId: 2,
    userId: 'u1001',
    userName: '小秦',
    status: '存在',
    scores: {
      total: 4.0,
      item: 4.0,
      atmosphere: 3.0,
      duration: 4.0,
      cost: 2.0,
      people: 3.0,
    },
    text: '总体不错，项目安排合理，气氛也可以。',
    images: [
      'https://via.placeholder.com/80',
      'https://via.placeholder.com/80',
      'https://via.placeholder.com/80',
    ],
    leaderScore: 4,
    leaderText: '领队服务很好，沟通及时。',
    leaderReply: '感谢你的反馈，我们会继续改进。',
    operator: '运营A',
  },
  {
    id: 102,
    activityId: 2,
    userId: 'u1002',
    userName: '小李',
    status: '已删除',
    scores: {
      total: 3.5,
      item: 3.0,
      atmosphere: 3.0,
      duration: 4.0,
      cost: 2.0,
      people: 3.0,
    },
    text: '有些地方可以改进，比如时间衔接。',
    images: [],
    leaderScore: 3,
    leaderText: '',
    leaderReply: '',
    operator: '运营B',
  },
  {
    id: 103,
    activityId: 2,
    userId: 'u1003',
    userName: '小王',
    status: '存在',
    scores: {
      total: 5.0,
      item: 5.0,
      atmosphere: 5.0,
      duration: 5.0,
      cost: 5.0,
      people: 5.0,
    },
    text: '非常满意，安排很周到，值得推荐！',
    images: ['https://via.placeholder.com/80'],
    leaderScore: 5,
    leaderText: '优秀的体验，赞！',
    leaderReply: '谢谢支持，期待下次再见！',
    operator: '运营A',
  },
  {
    id: 104,
    activityId: 2,
    userId: 'u1004',
    userName: '测试用户',
    status: '存在',
    scores: {
      total: 2.5,
      item: 2.0,
      atmosphere: 2.0,
      duration: 3.0,
      cost: 2.0,
      people: 3.0,
    },
    text: '体验一般，费用偏高。',
    images: [],
    leaderScore: 2,
    leaderText: '需要改进沟通和行程时间。',
    leaderReply: '',
    operator: '运营C',
  },
];

export default reviewMock;
export { reviewMock };
