// Знаходимо елементи сторінки та задаємо класи підсвічування відповідей.
const quizForm = document.querySelector('#quiz-form');
const questionsContainer = document.querySelector('#quiz-questions');
const questionCount = document.querySelector('#question-count');
const submitButton = quizForm.querySelector('button[type="submit"]');
const quizMessage = document.querySelector('#quiz-message');
const quizResult = document.querySelector('#quiz-result');
const retryButton = document.querySelector('#retry-button');
const answerStyleClasses = [
  'fw-semibold',
  'bg-success-subtle',
  'text-success-emphasis',
  'bg-danger-subtle',
  'text-danger-emphasis'
];

// Створює HTML питань і варіантів відповідей із даних тесту.
function renderQuestions(questions) {
  questionsContainer.replaceChildren();

  questions.forEach(function (question, questionIndex) {
    if (questionIndex > 0) {
      const separator = document.createElement('hr');
      separator.className = 'my-4';
      questionsContainer.append(separator);
    }

    const fieldset = document.createElement('fieldset');
    fieldset.className = 'mb-4';
    fieldset.dataset.correctAnswer = question.correctAnswer;

    const legend = document.createElement('legend');
    legend.className = 'fs-5 fw-semibold mb-3';
    legend.textContent = `${questionIndex + 1}. ${question.text}`;
    fieldset.append(legend);

    question.answers.forEach(function (answer, answerIndex) {
      const wrapper = document.createElement('div');
      wrapper.className = 'form-check rounded py-2 px-5 mb-2';

      const input = document.createElement('input');
      input.className = 'form-check-input';
      input.type = 'radio';
      input.name = question.id;
      input.id = `${question.id}-${answerIndex}`;
      input.value = answer.value;

      const label = document.createElement('label');
      label.className = 'form-check-label';
      label.htmlFor = input.id;
      label.textContent = answer.text;

      wrapper.append(input, label);
      fieldset.append(wrapper);
    });

    questionsContainer.append(fieldset);
  });

  questionCount.textContent = `${questions.length} questions`;
}

// Прибирає підсвічування всіх відповідей одного питання.
function clearAnswerStyles(question) {
  question.querySelectorAll('.form-check').forEach(function (answer) {
    answer.classList.remove(...answerStyleClasses);
  });

  question.querySelectorAll('.form-check-input').forEach(function (input) {
    input.classList.remove('is-valid', 'is-invalid');
  });
}

// Підсвічує відповідь зеленим для correct, інакше — червоним.
function highlightAnswer(input, status) {
  if (!input) return;
  const answer = input.closest('.form-check');
  const colorClasses = status === 'correct'
    ? ['bg-success-subtle', 'text-success-emphasis']
    : ['bg-danger-subtle', 'text-danger-emphasis'];

  answer.classList.add('fw-semibold');
  answer.classList.add(...colorClasses);
  input.classList.add(status === 'correct' ? 'is-valid' : 'is-invalid');
}

// Перевіряємо відповіді при надсиланні форми та блокуємо завершений тест.
quizForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const questions = quizForm.querySelectorAll('fieldset');

  const missedQuestions = [];

  questions.forEach(function (question) {

    const selectedAnswer = question.querySelector('input[type="radio"]:checked');

    if (!selectedAnswer) {
         missedQuestions.push(question);
    }
  });

    if (missedQuestions.length > 0) {
        quizMessage.textContent = 'Дайте відповідь на всі питання';
        quizMessage.classList.remove('d-none');
        quizResult.classList.add('d-none');
        return;
    }

    quizMessage.classList.add('d-none');
    let correctCount = 0;

    questions.forEach(function(question) {
      clearAnswerStyles(question)
    });

    questions.forEach(function (question) {
      const selectedAnswer = question.querySelector('input[type="radio"]:checked');

          const correctAnswer = question.dataset.correctAnswer;
    const correctInput = question.querySelector(
      `input[value="${correctAnswer}"]`
    );

    if (selectedAnswer.value === correctAnswer) {
      correctCount++;
      highlightAnswer(selectedAnswer, 'correct');
    } else {
      highlightAnswer(selectedAnswer, 'incorrect');
      highlightAnswer(correctInput, 'correct');
    }
  });

  quizResult.textContent = `Кількість правильних відповідей: ${correctCount}. Всього: ${questions.length}`; 
  quizResult.classList.remove('d-none');

  quizForm.querySelectorAll('input[type="radio"]').forEach(function (input) {
    input.disabled = true;
  });

  submitButton.disabled = true;
});

// Завдання 3
retryButton.addEventListener('click', function () {

quizForm.querySelectorAll('input[type="radio"]').forEach(
  function (input) {
    input.checked = false;
    input.disabled = false;
  }
);

const questions = quizForm.querySelectorAll('fieldset');
questions.forEach(function (question) {
  clearAnswerStyles(question);
});

quizResult.textContent = '';
quizResult.classList.add('d-none');

quizMessage.textContent = '';
quizMessage.classList.add('d-none');

submitButton.disabled = false;
});

// Отримуємо дані з мока, відображаємо питання та вмикаємо кнопку.
const quizQuestions = fetchQuizQuestions();
renderQuestions(quizQuestions);
submitButton.disabled = false;