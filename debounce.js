// Implement a debounce function in JavaScript that limits the frequency of a function’s
// execution when it’s called repeatedly within a specified time frame.

/*
Debouncing ensures that a function is called only after a specified time has passed since the last event. 
If the event happens again within the delay, the timer resets.

When to Use Debouncing
Delayed Execution for User Input
Debouncing is ideal when you want to execute a function only after the user has stopped performing an action. Examples:

Search Input: Trigger an API call only after the user has stopped typing in a search box.
Form Validation: Validate inputs after the user stops entering text.
Reducing Redundant Actions

Resize Events: Execute layout adjustments only after the user has finished resizing the window.
Auto-Save: Save changes only after the user has stopped editing for a certain period.

Use debouncing for delayed actions when events happen sporadically or in quick bursts.

*/

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer); // Clear the previous timer
    timer = setTimeout(() => {
      fn.apply(this, args); // Execute the function with the correct context and arguments
    }, delay);
  };
}

// Example Usage:
const logMessage = debounce(() => {
  console.log("Debounced function executed");
}, 1000);

logMessage("msg"); // Will execute after 1 second
logMessage(); // Cancels the previous execution and starts a new timer

