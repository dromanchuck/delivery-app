import moment from 'moment';
import 'moment-timezone';

import { BaseService } from './BaseService';

class OrdersService extends BaseService {
  public async getOrders(page: number) {
    return this.get(
      `orders?&size=10&page=${page}&filter_statuses=DRAFT,NEW,ACCEPTED,CANCELED_BY_CUSTOMER,DECLINED,PREPARING,FINISHED,PICKED_UP,ABANDONED,EXPIRED`,
    );
  }

  public async getOrder(orderID: number) {
    return this.get(`orders/${orderID}`);
  }

  public async cancelOrder(orderID: number) {
    return this.post(`orders/${orderID}/cancel`);
  }

  public async abandonOrder(orderID: number) {
    return this.post(`orders/${orderID}/abandon`);
  }

  public async getOrdersWithFilters() {
    return this.get(`orders?filter_statuses=DRAFT,NEW,ACCEPTED,PREPARING,FINISHED&size=200`);
  }

  public async changeOrderPickTime(
    pickUpTime: string,
    prevPickUpTime: string,
    orderId: number,
    time_zone: string,
    selectedDate: string,
  ) {
    const [pickUpHours, pickUpMinutes] = pickUpTime.split(':');
    const [date, month, year] = selectedDate.split('/');
    const hours = Number(pickUpHours);
    const minutes = Number(pickUpMinutes);

    const previous = moment.tz(prevPickUpTime, 'YYYY-MM-DDTHH:mm:ssZ', time_zone);
    const current = moment.tz(`${year}-${month}-${date} ${hours}:${minutes}`, 'YYYY-MM-DDTHH:mm:ssZ', time_zone);

    const diff = current.diff(previous, 'minutes');

    return this.post(`orders/${orderId}/pickup_time?minutes=${diff}`);
  }

  public async markAsPickedUp(orderID: number) {
    return this.post(`orders/${orderID}/picked_up`);
  }

  public async deleteOrderHistory() {
    return this.post(`orders/invisible`);
  }

  public async deleteOrder(orderId: number) {
    return this.post(`orders/${orderId}/visibility?is_visible=false`);
  }
}

export const ordersService = new OrdersService();
