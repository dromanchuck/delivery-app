export class PushNotAllowed extends Error {
  constructor() {
    super();
    this.message = 'Push notifications not allowed in phone settings';
  }
}

export class PushNotEnabled extends Error {
  constructor() {
    super();
    this.message = 'Push notifications not enabled in app settings';
  }
}
