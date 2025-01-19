/* Throttling : Limit the number of times a function can be called in a given time frame

-Use timestamp-based throttling (your current approach) when:
    You want simple and efficient throttling.
    You need precise execution based on elapsed time.

-Use setTimeout-based throttling when:
    You need the throttled function to execute at regular intervals, even if the user is continuously invoking it.


Throttling ensures that a function is called at most once in a specified time interval, 
 no matter how many times an event occurs.

**When to Use Throttling

-Continuous Event Handling
    Throttling is ideal when you want to handle events at regular intervals, regardless of how often the event fires. Examples:

   -Scrolling: Update a progress bar or load additional content while scrolling (but not on every scroll event).
   -Resizing a Window: Adjust layout or re-render components at fixed intervals while the user resizes.
   -Mouse Movement: Capture mouse coordinates at intervals for a game or drawing application.

-Rate Limiting

    -API calls: Limit the number of requests sent to a server in a given time frame.
    -Button clicks: Prevent users from rapidly triggering actions like form submissions.

Use throttling for consistent updates during frequent events.

*/

function throttling(func, delay) {
  let shouldCall = true;

  return function (...arg) {
    if (!shouldCall) return;

    func(...arg);
    shouldCall = false;
    setTimeout(() => {
      shouldCall = true;
    }, delay);
  };
}

// function throttling(func, delay) {
//     let lastCall = 0; // Initialize the last call timestamp

//     return function (...args) {
//       const now = Date.now();
//       if (now - lastCall >= delay) {
//         lastCall = now;
//         func(...args);
//       }
//     };
//   }

const throttledLog = throttling(
  (msg) => console.log(msg, new Date().toISOString()),
  2000
);

console.log("Test started:");
throttledLog("Call 1"); // Should execute immediately
throttledLog("Call 2"); // Ignored
throttledLog("Call 3"); // Ignored

setTimeout(() => throttledLog("Call 4"), 1000); // Ignored (still within 2000ms)
setTimeout(() => throttledLog("Call 5"), 2500); // Executes (after 2000ms)
setTimeout(() => throttledLog("Call 6"), 3000); // Ignored
setTimeout(() => throttledLog("Call 7"), 5000); // Executes
