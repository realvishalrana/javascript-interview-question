/*
Write a function that takes an array of promises and a variable ‘concurrency’
 and returns an array with the responses after completing all the promises such that
  only ‘concurrency’ number of promises are executed at any point of time.

*/

/* if i need to call n number of api using promise , if some api are not called i want to call
 again only that api that fail how to do that
 */

// Mock API function (replace this with your actual API call)
const mockApiCall = (id) => {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.5; // Simulate success/failure
    setTimeout(() => {
      success ? resolve(`API ${id} succeeded`) : reject(`API ${id} failed`);
    }, 1000);
  });
};

// Function to retry failed API calls
const retryFailedCalls = async (apiCalls, maxRetries = 3) => {
  let retries = 0;
  let results = await Promise.allSettled(apiCalls);

  while (retries < maxRetries) {
    const failedCalls = results
      .map((result, index) => (result.status === "rejected" ? index : -1))
      .filter((index) => index !== -1)
      .map((index) => apiCalls[index]()); // Recreate the failed calls

    if (failedCalls.length === 0) break; // No more failed calls, exit loop

    retries++;
    console.log(
      `Retrying ${failedCalls.length} failed APIs, attempt ${retries}`
    );
    const retryResults = await Promise.allSettled(failedCalls);

    // Update results with retry results
    results = results.map((result, index) =>
      result.status === "rejected" ? retryResults.shift() : result
    );
  }

  return results;
};

// Example usage
(async () => {
  const apiCalls = [
    () => mockApiCall(1),
    () => mockApiCall(2),
    () => mockApiCall(3),
    () => mockApiCall(4),
  ];

  const results = await retryFailedCalls(apiCalls);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`API ${index + 1}: Success - ${result.value}`);
    } else {
      console.log(`API ${index + 1}: Failed after retries - ${result.reason}`);
    }
  });
})();

// Mock API function (replace this with your actual API call)
// const mockApiCall = (id) => {
//   return new Promise((resolve, reject) => {
//     const success = Math.random() > 0.5; // Simulate success/failure
//     setTimeout(() => {
//       success ? resolve(`API ${id} succeeded`) : reject(`API ${id} failed`);
//     }, 1000);
//   });
// };

// Function to call APIs and retry only the failed ones
const callApisWithRetry = async (apis, maxRetries = 3) => {
  let retryCount = 0;
  let failedApis = apis; // Start with all APIs to be called

  while (failedApis.length > 0 && retryCount < maxRetries) {
    console.log(
      `Attempt ${retryCount + 1}: Calling ${failedApis.length} APIs...`
    );

    // Call all APIs and capture results
    const results = await Promise.allSettled(failedApis.map((api) => api()));

    // Filter out successful APIs and only keep the failed ones
    failedApis = results
      .map((result, index) => {
        if (result.status === "rejected") {
          console.log(`API ${index + 1} failed. Retrying...`);
          return apis[index]; // Keep the failed API for retry
        }
        console.log(`API ${index + 1} succeeded.`);
        return null; // API succeeded, don't retry
      })
      .filter((api) => api !== null); // Remove null (successful ones)

    retryCount++;

    // If no failed APIs, break the loop
    if (failedApis.length === 0) {
      console.log("All APIs succeeded!");
      break;
    }

    console.log(`${failedApis.length} APIs failed, retrying...`);
  }

  // Return the final results, including successes and failures
  return results;
};

// Example usage
(async () => {
  const apis = [
    () => mockApiCall(1),
    () => mockApiCall(2),
    () => mockApiCall(3),
    () => mockApiCall(4),
  ];

  const results = await callApisWithRetry(apis);

  // Log the final results of all API calls
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`API ${index + 1}: Success - ${result.value}`);
    } else {
      console.log(`API ${index + 1}: Failed - ${result.reason}`);
    }
  });
})();

// Retry function with correct retry logic
const retry = async (fn, MAX_RETRY_COUNT) => {
  let retryCOUNT = 0;

  while (retryCOUNT <= MAX_RETRY_COUNT) {
    try {
      return await fn(); // Attempt to execute the function
    } catch (e) {
      console.error(`Retry ${retryCOUNT + 1} failed:`, e.message);
      retryCOUNT++;
      if (retryCOUNT > MAX_RETRY_COUNT) {
        throw e; // Throw error after exceeding retry limit
      }
    }
  }
};

// Simulate an API call
const callApi = async (api) => {
  console.log(`Calling API: ${api}`);
  if (Math.random() > 0.7) {
    // Simulate success
    return `Response from ${api}`;
  } else {
    // Simulate failure
    throw new Error(`Failed to call ${api}`);
  }
};

// Retry logic for multiple APIs
const apiList = ["api-1", "api-2"];

const executeAllApis = async () => {
  const responses = await Promise.allSettled(
    apiList.map((api) => retry(() => callApi(api), 3)) // Pass the API call to retry
  );

  responses.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Success for ${apiList[index]}: ${result.value}`);
    } else {
      console.error(`Failure for ${apiList[index]}: ${result.reason.message}`);
    }
  });
};

executeAllApis();

/*
 state in promise 

 pending : this is the intial state of the promise before the promise is fulfilled or rejected and which we start from.
 fulfilled: this means that the pro mise has been fulfilled and now has a value. 
 rejected : this means that the promise has been rejected and has a reason why it was rejected.

 a pending promise can either:
 - be fulfilled with a value
 - or be rejected with a reason (error)

*/

/* 

then vs asyn/await

then : used to handle the result of a promise
asyn/await : used to write asynchronous code that looks synchronous


*/

// Example of using .then() with a promise

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data fetched successfully");
    }, 1000);
  });
}

console.log("Start");

fetchData()
  .then((data) => {
    console.log(data);
    return "Another process with .then";
  })
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error("Error:", error);
  });

console.log("End");

// Start
// End
// Data fetched successfully
// Another process with .then

// Example of using async/await with a promise

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data fetched successfully");
    }, 1000);
  });
}

async function processData() {
  console.log("Start");

  try {
    const data = await fetchData();
    console.log(data);

    const result = "Another process with async/await";
    console.log(result);
  } catch (error) {
    console.error("Error:", error);
  }

  console.log("End");
}

processData();

// Start
// Data fetched successfully
// Another process with async/await
// End

/* 
Microtasks always run before macrotasks, even if they are scheduled later.

Synchronous code: Executes immediately and blocks further execution until complete.
Microtasks (Promise callbacks, async/await, MutationObserver ): These have higher priority than macrotasks.
Macrotasks (e.g., setTimeout,setInterval,DOM Events, Web API callbacks): Execute after the current microtask queue is cleared.

If all tasks are scheduled to run "at the same time":

Synchronous code runs first.
Microtasks (માઇક્રોટાસ્ક) (e.g., resolved Promises or code after await) are executed next.
Macrotasks (મેક્રોટાસ્ક) (e.g., setTimeout, Web API callbacks) are executed afterward.

*/

// Example of event loop order with synchronous, microtask, and macrotask code

console.log("Synchronous Start"); // (1)

setTimeout(() => console.log("setTimeout"), 0); // (4 - Macrotask)

Promise.resolve().then(() => console.log("Promise")); // (3 - Microtask)

(async () => {
  await null;
  console.log("Async/Await");
})(); // (2 - Microtask)

console.log("Synchronous End"); // (1)

// Synchronous Start
// Synchronous End
// Promise
// Async/Await
// setTimeout

/*  Synchronous logs (Synchronous Start, Synchronous End) run first.
Microtasks (Promise and Async/Await) execute in the order they are queued.
Finally, the macrotask (setTimeout) executes after all microtasks. 
*/

/* 1st example */
Promise.resolve().then(() => console.log("Microtask 1"));
console.log(3);
setTimeout(() => console.log("Macrotask 2"), 0);

// 3
// Microtask 1
// Macrotask 2

/* 2nd example */

Promise.resolve().then(() => setTimeout(() => console.log("Macrotask 1"), 100));
console.log(3);
setTimeout(() => console.log("Macrotask 2"), 100);

// 3
// Macrotask 2
// Macrotask 1

/* in 2nd example macrotask 1 is delayed by 100 ms due to setTiemout is call inside the promise */

/* 3rd example */

Promise.resolve(console.log("first"));
console.log(3);
setTimeout(() => console.log("second"), 1000);

// first
// 3
// second (after 1 second)
/* In 3rd example when then is present that time then it's become asynorious task, resolve mease resolve immediately */

/* 4th example */

Promise.resolve(console.log("first")).then(() => console.log("third"));
console.log(3);
setTimeout(() => console.log("second"), 1000);

// first
// 3
// third
// second (after 1 second)
/* In 3rd example when then is present that time then it's become asynorious task, resolve mease resolve immediately */

/* Promise.all

It runs all promises concurrently (not sequentially).
It waits for all promises to settle (resolve or reject) before proceeding.
If even one promise rejects, Promise.all immediately rejects with that rejection reason.
If all promises resolve, Promise.all resolves with an array of their results.

Promise.all waits until all promises in the array passed to it have been resolved (or one has been rejected). It will:

** issue in proimse

If any promise in the array rejects, Promise.all immediately rejects and does not wait for the other promises to resolve or reject.

*/

const p1 = new Promise((resolve, reject) => {
  resolve("Promise 1");
});

const p2 = new Promise((resolve, reject) => {
  // resolve("Promise 2")
  setTimeout(() => {
    resolve("Promise 2");
  }, 1000);
});
const p3 = new Promise((resolve, reject) => {
  resolve("Promise 3");
});


Promise.all([p1, p2, p3])
  .then((values) => console.log(values)) // Resolves to an array of results
  .catch((error) => console.error(error));

// [ 'Promise 1', 'Promise 2', 'Promise 3' ]

/* Promise.allSettled

 Use Promise.allSettled if you want the results of all promises regardless of whether they resolve or reject.
  It waits for all promises to settle (resolve or reject) before proceeding.
  It resolves to an array of objects with the status and value (or reason) of each promise.

*/

const p4 = new Promise((resolve, reject) => {
  resolve("Promise 1");
});

const p5 = new Promise((resolve, reject) => {
  reject("Promise 2");
  // resolve("Promise 2");
  // setTimeout(() => {
  //   resolve("Promise 2");
  // }, 1000);
});
const p6 = new Promise((resolve, reject) => {
  resolve("Promise 3");
});

Promise.allSettled([p4, p5, p6])
  .then((values) => console.log(values)) // Resolves to an array of results
  .catch((error) => console.error(error));

// [
//   { status: 'fulfilled', value: 'Promise 1' },
//   { status: 'fulfilled', value: 'Promise 2' },
//   { status: 'fulfilled', value: 'Promise 3' }
// ]
