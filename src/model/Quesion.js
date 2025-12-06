export default class Question {
    _question;
    _answers = [];
    _right_answers = [];

    constructor(question, answers, right_answers) {
        this._answers = answers;
        this._question = question;
        this._right_answers = right_answers;
    }

    get right_answers() {
        return this._right_answers;
    }

    get question() {
        return this._question;
    }

    get answers() {
        return this._answers;
    }
}