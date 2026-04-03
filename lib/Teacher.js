const User = require('./User');

class Teacher extends User {
    constructor(id, name) {
        super(id, name);
        this.type = "Teacher";
    }
}

module.exports = Teacher;