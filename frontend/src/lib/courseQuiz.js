// Shared by course authoring and the student reader. No quiz is inferred from an id.
export function validateCourseQuiz(quiz) {
  const errors = {};
  if (!Array.isArray(quiz) || quiz.length < 1 || quiz.length > 10) {
    return { quiz: 'Add 1–10 questions before publishing.' };
  }
  const ids = new Set();
  quiz.forEach((item, index) => {
    const key = `quiz.${index}`;
    if (!item || typeof item !== 'object') { errors[key] = 'Add a valid question.'; return; }
    const id = typeof item.id === 'string' ? item.id.trim() : '';
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,119}$/.test(id) || ids.has(id)) errors[`${key}.id`] = 'Each question needs a different valid id.';
    ids.add(id);
    if (typeof item.question !== 'string' || !item.question.trim() || item.question.trim().length > 300) errors[`${key}.question`] = 'Enter a question of 1–300 characters.';
    if (!Array.isArray(item.options) || item.options.length < 2 || item.options.length > 4) errors[`${key}.options`] = 'Add 2–4 answer options.';
    else {
      const options = new Set();
      item.options.forEach((option, optionIndex) => {
        if (typeof option !== 'string' || !option.trim() || option.trim().length > 200) errors[`${key}.options.${optionIndex}`] = 'Enter an answer of 1–200 characters.';
        else if (options.has(option.trim().toLowerCase())) errors[`${key}.options.${optionIndex}`] = 'Use a different answer for each option.';
        if (typeof option === 'string') options.add(option.trim().toLowerCase());
      });
    }
    if (!Number.isInteger(item.correctIndex) || item.correctIndex < 0 || !Array.isArray(item.options) || item.correctIndex >= item.options.length) errors[`${key}.correctIndex`] = 'Select one correct answer.';
    if (item.explanation !== undefined && (typeof item.explanation !== 'string' || item.explanation.trim().length > 500)) errors[`${key}.explanation`] = 'Keep the explanation to 500 characters or fewer.';
  });
  return errors;
}

export function getCourseQuiz(course) {
  if (Object.keys(validateCourseQuiz(course?.quiz)).length) return [];
  return course.quiz.map(item => ({ id: item.id.trim(), question: item.question.trim(), options: item.options.map(option => option.trim()), correctIndex: item.correctIndex, explanation: item.explanation?.trim() || '' }));
}
