const User = require('./User');

class Student extends User {
    constructor(id, name) {
        super(id, name);
        this.type = "Student";
    }
}

module.exports = Student;