function greet() {
  return "hello from CodeBuild";
}

if (require.main === module) {
  console.log(greet());
}

module.exports = { greet };


