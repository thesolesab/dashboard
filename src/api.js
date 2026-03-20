let data = [
    { name: "Выручка", minmax: [0, 1000000] },
    { name: "Наличные", minmax: [0, 500000] },
    { name: "Безналичный расчет", minmax: [0, 500000] },
    { name: "Кредитные карты", minmax: [0, 300000] },
    { name: "Средний чек", minmax: [0, 2000] },
    { name: "Средний гость", minmax: [0, 2000] },
    { name: "Удаления из чека (после оплаты). руб", minmax: [0, 2000] },
    { name: "Удаления из чека (до оплаты). руб", minmax: [0, 2000] },
    { name: "Количество чеков", minmax: [0, 50] },
    { name: "Количество гостей", minmax: [0, 50] }
]

// имитация запроса таблицы
export const fetchTableData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            data.forEach(el => {
                const min = el.minmax[0]
                const max = el.minmax[1]
                el.today = rand(min, max)
                el.yesterday = rand(min, max)
                el.week = rand(min, max)
                el.history = generateHistory(min, max)
            })

            resolve(data);
        }, 800); // задержка
    });
};


// имитация данных графика
export const fetchChartData = (today, yesterday, week) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(generateHistory(today, yesterday, week));
        }, 600);
    });
};

// утилиты
const rand = (min, max) =>
    Math.floor(Math.random() * (max - min + 1) + min);

const generateHistory = (today, yesterday, week) => {
    let min = Math.min(today, yesterday, week)
    let max = Math.max(today, yesterday, week)

    let h = Array.from({ length: 7 }, () => rand(min, max))
    h[6] = today
    h[0] = week
    h[5] = yesterday

    return h;
};