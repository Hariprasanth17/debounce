const input = document.getElementById("input");
const Default = document.getElementById("Default");
const Debounce = document.getElementById("Debounce");
const Throttle = document.getElementById("Throttle");

input.addEventListener("input", (e) => {
    Default.innerText = e.target.value
    updateDebounceText(e.target.value)
    updateThrottleText(e.target.value)
})


const updateDebounceText = debounce(text => {
    Debounce.innerText = text
})

const updateThrottleText = throttle(text => {
    Throttle.innerText = text
})

function debounce(cd, delay = 1000) {
    let time
    return (...args) => {
        clearTimeout(time)
        console.log(...args)

        time = setTimeout(() => {
            cd(...args)
        }, delay)
    }
}

// 1)It takes last value of time (1.9 s value)

function throttle(cb, delay = 1000) {
    let wait = false;
    let storedArgs = null;

    // function checkStoredArgs() {
    //     if (storedArgs == null) {
    //         wait = false;
    //     } else {
    //         cb(...storedArgs);
    //         storedArgs = null;
    //         setTimeout(checkStoredArgs, delay);
    //     }
    // }


    return (...args) => {
        console.log('from t', wait, args)
        if (wait) {
            // if (!storedArgs) {
            //     storedArgs = args;
            // }
            return;
        }

        cb(...(args || []));
        wait = true;
        // storedArgs = null;
        setTimeout(() => {
            wait = false;
        }, delay)
        // setTimeout(checkStoredArgs, delay);
    }
}

const tfunc = throttle((x) => {
    console.log("value", x)
}, 3000)

const timerId = setInterval(() => {
    tfunc(Math.random())

}, 1000)

setTimeout(() => {
    clearInterval(timerId)
}, 10000)


//2)it takes first value of the time(1.1s value)

// function throttle(cb, delay = 1000) {
//     let wait = false;
//     let storedArgs = null;

//     // function checkStoredArgs() {
//     //     if (storedArgs == null) {
//     //         wait = false;
//     //     } else {
//     //         cb(...storedArgs);
//     //         storedArgs = null;
//     //         setTimeout(checkStoredArgs, delay);
//     //     }
//     // }


//     return (...args) => {
//         console.log('from t', wait, args)
//         if (wait) {
//             if (!storedArgs) {
//                 storedArgs = args;
//             }
//             return;
//         }

//         cb(...(storedArgs || args));
//         wait = true;
//         storedArgs = null;
//         setTimeout(() => {
//             wait = false;
//         }, delay)
//         // setTimeout(checkStoredArgs, delay);
//     }
// }

// const tfunc = throttle((x) => {
//     console.log("value", x)
// }, 3000)

// const timerId = setInterval(() => {
//     tfunc(Math.random())

// }, 1000)

// setTimeout(() => {
//      clearInterval(timerId)
// }, 10000)