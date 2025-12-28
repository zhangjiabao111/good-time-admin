export interface AccountInfo {
  userId: string;
  balance: number;
  totalConsume?: number;
  totalWithdraw?: number;
}

export interface WithdrawRecord {
  id: string;
  userId: string;
  amount: number;
  transactionNo: string;
  withdrawType: 'wechat' | 'bank';
  submitTime: string;
  status: 'pending' | 'approved' | 'rejected';
  approver?: string;
  approveTime?: string;
  rejectReason?: string;
}

export interface ConsumeRecord {
  id: string;
  userId: string;
  consumeType: string;
  paymentMethod: string;
  amount: number;
  time: string;
}

export interface WithdrawDetailRecord {
  id: string;
  userId: string;
  amount: number;
  transactionNo: string;
  withdrawType: 'wechat' | 'bank';
  submitTime: string;
  status: 'pending' | 'approved' | 'rejected';
  approver?: string;
  approveTime?: string;
  rejectReason?: string;
}

export interface GetAccountInfoParams {
  userId?: string;
}

export interface GetWithdrawListParams {
  userId?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface ApproveWithdrawParams {
  id: string;
  action: 'approve' | 'reject';
  remark?: string;
}

export interface GetConsumeRecordParams {
  userId: string;
}

export interface GetWithdrawRecordParams {
  userId: string;
}
