const app = require("./app");

app.listen(process.env.PORT, () => {
  console.log(`🚀 Application run on port ${process.env.PORT}`);
});
