const express = require('express');
const app = express();
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const yaml = require('yamljs');
const port = process.env.PORT || 3001;

app.use(cors());
// Parse JSON request bodies
app.use(express.json());
const users = ["Victor", "Louane", "Olivier", "Alexandre", "Nathan"]
  .map((name, index) => ({ id: String(index + 1), name }));

app.get('/users', (req, res) => {
  res.send(users);
});

app.post('/login', (req, res) => {
  const { user, password } = req.body || {};
  const result = { errorMessage: "", successLogin: false };

  if (typeof user !== 'string' || typeof password !== 'string' || !user || !password) {
    result.errorMessage = "user et password sont requis";
    return res.status(400).send(result);
  }
  if (password.length !== 4) {
    result.errorMessage = "Le mot de passe doit contenir 4 caractères";
    return res.status(400).send(result);
  }

  const found = users.find(u => u.name.toLowerCase() === user.toLowerCase() || u.id === user);
  if (!found || found.name.substring(0, 4) !== password) {
    result.errorMessage = "Utilisateur ou mot de passe invalide";
    return res.status(401).send(result);
  }

  result.successLogin = true;
  result.bonneFinDeSession = true;
  res.send(result);
});

const swaggerDocument = yaml.load('./swaggerdoc.yml');

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

