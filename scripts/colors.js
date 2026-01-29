const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m"
};

console.log(`${colors.red}Red text${colors.reset}`);
console.log(`${colors.green}Green text${colors.reset}`);
console.log(`${colors.yellow}Yellow text${colors.reset}`);
console.log(`${colors.blue}Blue text${colors.reset}`);
console.log(`${colors.magenta}Magenta text${colors.reset}`);
console.log(`${colors.cyan}Cyan text${colors.reset}`);
console.log("Normal text");
