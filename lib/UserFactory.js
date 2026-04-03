const Student = require('./Student');
const Teacher = require('./Teacher');

class UserFactory {
    static createUser(type, id, name) {
        switch (type) {
            case "Student": return new Student(id, name);
            case "Teacher": return new Teacher(id, name);
            default: throw new Error("Unknown user type");
        }
    }
}

module.exports = UserFactory;