import React from 'react'
import PropTypes from 'prop-types'

function QuizItemComponent(props) {
    return (
        <div className={"question"}>
            <h2> Question: {props.question}</h2>
            <ul>
                {props.answers.map((answer, index) =>
                    <li key={index}>
                        <input type="checkbox"
                               id={`answer-${index}`}
                               name={answer}
                               value={answer}
                        />
                        <label htmlFor={`answer-${index}`}> {answer}</label>
                    </li>
                )}
            </ul>
        </div>
    )
}

QuizItemComponent.propTypes = {
    question: PropTypes.string,
    answers: PropTypes.array
}

export default QuizItemComponent


