
const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));


function stepOne(): Promise<string> {
  return new Promise(async (resolve) => {
    await delay(1000); 
    resolve("Шаг 1 завершен (взяли данные из базы)");
  });
}

function stepTwo(): Promise<string> {
  return new Promise(async (resolve) => {
    await delay(500); 
    resolve("Шаг 2 завершен (обработали данные)");
  });
}

function stepThree(): Promise<string> {
  return new Promise(async (resolve) => {
    await delay(800); // задержка 0.8 секунды
    resolve("Шаг 3 завершен (сохранили отчет)");
  });
}

async function runSequentialChain(): Promise<void> {
 
  console.time("Время выполнения цепочки");

 
  const res1 = await stepOne();
  console.log(res1);

  const res2 = await stepTwo();
  console.log(res2);

  const res3 = await stepThree();
  console.log(res3);

  console.timeEnd("Время выполнения цепочки"); 
}



async function processSingleString(str: string): Promise<string> {
  await delay(1200); 
  return str.toUpperCase();
}

async function processArrayParallel(strings: string[]): Promise<void> {
  
  console.time("Время параллельной обработки");

  
  const promises = strings.map(item => processSingleString(item));

  
  const results = await Promise.all(promises);

  console.log("Результат обработки:", results);
  console.timeEnd("Время параллельной обработки"); 
}



function successfulPromise(id: number, ms: number): Promise<string> {
  return new Promise(async (resolve) => {
    await delay(ms);
    resolve(`Промис №${id} успешно отработал`);
  });
}

function failingPromise(ms: number): Promise<string> {
  return new Promise(async (_, reject) => {
    await delay(ms);
    reject(new Error("Упс! Промис №2 упал с ошибкой критического сбоя!"));
  });
}

async function runParallelWithFailure(): Promise<void> {
 
  
  try {
    
    await Promise.all([
      successfulPromise(1, 400),
      failingPromise(600), 
      successfulPromise(3, 500)
    ]);
  } catch (error: any) {
    console.log("Перехвачена ошибка!");
    console.log(`Текст ошибки: ${error.message}`);
  }
}



async function dynamicDelayPromise(ms: number): Promise<string> {
  await delay(ms);
  return `Промис на ${ms}ms завершен`;
}

async function runDynamicParallel(delaysArray: number[]): Promise<void> {

  console.log(`Запускаем параллельно задержки для чисел: [${delaysArray}]`);
  console.time("Общее время выполнения задания 4");

  const promises = delaysArray.map(ms => dynamicDelayPromise(ms));
  const results = await Promise.all(promises);

  console.log("Результаты:", results);

  console.timeEnd("Общее время выполнения задания 4"); 
}


async function main() {
  await runSequentialChain();
  await processArrayParallel(["typescript", "node.js", "async", "await"]);
  await runParallelWithFailure();
  await runDynamicParallel([300, 1000, 500, 100]);
}

main();