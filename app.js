// Завдання 1

// "Порівняння кількох промісів"

// Ви маєте набір функцій, які повертають проміси з випадковими затримками. Ваше завдання — виконати всі проміси одночасно за допомогою Promise.all і обробити результати.

// Створіть функцію delayedPromise, яка приймає значення і затримку (у мілісекундах) і повертає проміс, який вирішується з заданим значенням після затримки.
// Створіть масив з 5 промісів, використовуючи функцію delayedPromise, із різними значеннями та затримками.
// Використайте Promise.all, щоб одночасно виконати всі проміси з масиву.
// Обробіть результати вирішення промісів та виведіть їх у консоль.

const randomIntegerFromInterval = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const delay1 = randomIntegerFromInterval(1000,10000)
const delay2 = randomIntegerFromInterval(1000,10000)
const delay3 = randomIntegerFromInterval(1000,10000)
const delay4 = randomIntegerFromInterval(1000,10000)
const delay5 = randomIntegerFromInterval(1000,10000)


const delayedPromise = (text, ms) => {
  return new Promise((res) => {
    setTimeout(() => {
      res(`promiseOne ${text} ready for ${ms}`);
    }, ms);
  });
};

const promiseOne = delayedPromise("promise one", delay1);

const promiseTwo = delayedPromise("promise Two", delay2);

const promiseTrhee = delayedPromise("promise three", delay3);

const promiseFour = delayedPromise("promise four", delay4);

const promiseFive = delayedPromise("promise five", delay5);

Promise.all([
  promiseOne,
  promiseTwo,
  promiseTrhee,
  promiseFour,
  promiseFive,
]).then((res) => console.log(res));


Promise.race([
  promiseOne,
  promiseTwo,
  promiseTrhee,
  promiseFour,
  promiseFive,
]).then((res) => console.log(res));


// Завдання 2

// "Змагання промісів"

// Ви маєте набір функцій, які повертають проміси з випадковими затримками. Ваше завдання — виконати всі проміси одночасно за допомогою Promise.race і отримати результат найшвидшого проміса.

// Створіть функцію randomDelay, яка приймає значення і повертає проміс з випадковою затримкою (від 1000 до 5000 мілісекунд).
// Створіть масив з 5 промісів, використовуючи функцію randomDelay, із різними значеннями.
// Використайте Promise.race, щоб виконати всі проміси з масиву і отримати результат найшвидшого проміса.
// Обробіть результат найшвидшого проміса та виведіть його у консоль.


