
import "../../css/style.css";
import "./QuizQuestion.css";

export default function Question({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  answerChecked
}) {
  return (
    <div className="quiz-content">
      <h2 className="quiz-progress">
        Otázka {questionNumber} z {totalQuestions}
      </h2>

      <h3>{question.question}</h3>

      <div className="quiz-answers">
        {question.answers.map((answer, index) => {
          let answerClass = "";

          if (answerChecked && index === question.correctAnswer) {
            answerClass = "correct";
          } else if (
            answerChecked &&
            index === selectedAnswer
          ) {
            answerClass = "incorrect";
          } else if (selectedAnswer === index) {
            answerClass = "selected";
          }

          return (
            <button
              key={index}
              className={answerClass}
              onClick={() => onSelectAnswer(index)}
              disabled={answerChecked}
            >
              {answer}
            </button>
          );
        })}
      </div>
    </div>
  );
}
