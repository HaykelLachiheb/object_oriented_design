class NotificationService {
    constructor() {
        this.observers = [];
    }
    register(user) {
        this.observers.push(user);
    }
    notifyAll(message) {
        this.observers.forEach(user => user.notify(message));
    }
    notifyUser(user, message) {
        user.notify(message);
    }
}

module.exports = NotificationService;