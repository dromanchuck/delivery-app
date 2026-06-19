import { BaseService } from './BaseService';

class ComplaintService extends BaseService {
  async sendComplaint(orderId: number, complaint_text: string) {
    return this.post(`${orderId}/complaint`, { complaint_text });
  }

  async getComplaintByOrderId(id: number) {
    return this.get(`complaints?order_id=${id}`);
  }

  async deleteComplaint(id: number) {
    return this.remove(`complaints/${id}`);
  }
}

export const complaintService = new ComplaintService();
