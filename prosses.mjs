import process from "process";

process.addListener("Exit", (code) => {
  console.log(`Process Exit event with code: ${code}`);
});

console.table(process.env);
console.table(process.argv);
console.info(process.report);
process.exit(1);
console.info("This is a log message from process module.");
