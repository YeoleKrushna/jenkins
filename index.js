const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log('Server running'));
}
