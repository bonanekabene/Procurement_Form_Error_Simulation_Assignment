function status(message, type) {
  const icons = {
    success: '\x1b[32m✓\x1b[0m',
    error: '\x1b[31m✗\x1b[0m',
    pending: '\x1b[33m⋯\x1b[0m'
  };
  console.log(`${icons[type]} ${message}`);
}

status("Server started", "success");
status("Loading data", "pending");
status("Failed to connect", "error");



console.log('┌────┬─────────┬─────────┐');
console.log('│ ID │ Name    │ Status  │');
console.log('├────┼─────────┼─────────┤');
console.log('│ 1  │ Alice   │ Active  │');
console.log('│ 2  │ Bob     │ Inactive│');
console.log('└────┴─────────┴─────────┘');


console.log('\x1b[36m\x1b[1m╔══════════════╗');
console.log('║  MAIN MENU  ║');
console.log('╚══════════════╝\x1b[0m');

console.log('1. Start');
console.log('2. Settings');
console.log('3. Exit');