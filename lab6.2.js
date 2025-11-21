function compose(...fns) {
    const arr  = [...fns];
    const errorListeners = [];
    const wrapped = function (result) {
        for (let i = arr.length - 1; i >= 0; i--) {
            try {
                if (typeof arr[i] !== 'function') {
                    throw new Error(arr[i] + ' is not a function');
                };
                result = arr[i](result);
            } catch(error) {
                errorListeners.forEach(function(callback) {
                    callback(error);
                });
                return undefined;
            };
        };
        return result;
    };
    wrapped.on = function(event, callback) {
        if (event === 'error') {
            errorListeners.push(callback);
        };
    };
    return wrapped;
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f1 = compose(cube, twice, inc);
const x1 = f1(5);
console.log(x1);

const f2 = compose(inc, inc);
const x2 = f2(7);
console.log(x2);

const f3 = compose(cube, 7, inc);

f3.on('error', function(error) { 
    console.log('Error caught: ' + error.message);
});

const x3 = f3(1);
console.log(x3);