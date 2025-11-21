function pipe(...fns) {
    for (let fn of fns) {
        if (typeof fn !== 'function') {
            throw new Error('Arguments must be functions');
        };
    };
    return function(result) {
        for (let fn of fns) {
            result = fn(result)
        };
        return result;
    };
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f1 = pipe(inc, twice, cube);
const x1 = f1(5);
console.log(x1);

const f2 = pipe(inc, inc);
const x2 = f2(7);
console.log(x2);

const f3 = pipe(inc, 7, cube);