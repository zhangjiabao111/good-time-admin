import { request } from '@umijs/max';
import type {
  AccountInfo,
  ApproveWithdrawParams,
  ConsumeRecord,
  GetAccountInfoParams,
  GetConsumeRecordParams,
  GetWithdrawListParams,
  GetWithdrawRecordParams,
  WithdrawDetailRecord,
  WithdrawRecord,
} from './typings';

// 获取账户信息
export async function getAccountInfo(params: GetAccountInfoParams) {
  return request<{
    success: boolean;
    data: AccountInfo[];
  }>('/api/fund/account-info', {
    method: 'GET',
    params,
  });
}

// 获取提现记录列表
export async function getWithdrawList(params: GetWithdrawListParams) {
  return request<{
    success: boolean;
    data: WithdrawRecord[];
    total: number;
  }>('/api/fund/withdraw-list', {
    method: 'GET',
    params,
  });
}

// 审批提现
export async function approveWithdraw(data: ApproveWithdrawParams) {
  return request<{
    success: boolean;
    message: string;
  }>('/api/fund/approve-withdraw', {
    method: 'POST',
    data,
  });
}

// 获取消费记录
export async function getConsumeRecord(params: GetConsumeRecordParams) {
  return request<{
    success: boolean;
    data: ConsumeRecord[];
  }>('/api/fund/consume-record', {
    method: 'GET',
    params,
  });
}

// 获取用户提现记录详情
export async function getWithdrawRecord(params: GetWithdrawRecordParams) {
  return request<{
    success: boolean;
    data: WithdrawDetailRecord[];
  }>('/api/fund/withdraw-record', {
    method: 'GET',
    params,
  });
}
