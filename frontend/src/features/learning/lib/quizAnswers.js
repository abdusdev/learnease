export function validQuizAnswers(questions, input) {
  const answers = {};
  for (const question of questions) {
    const value = input && Object.hasOwn(input, question.id) ? input[question.id] : undefined;
    if (Number.isInteger(value) && value >= 0 && value < question.options.length) answers[question.id] = value;
  }
  return answers;
}

export const unansweredQuestions = (questions, answers) => questions.filter((question) => !Object.hasOwn(validQuizAnswers([question], answers), question.id));
