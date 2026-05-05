const path = require('path');

const fastify = require('fastify')({
  logger: true,
});

fastify.register(require('fastify-static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/public/',
});

fastify.register(require('point-of-view'), {
  engine: {
    pug: require('pug'),
  },
  root: path.join(__dirname, 'views'),
  viewExt: 'pug',
});

fastify.register(require('fastify-formbody'));

const users = [
  { id: 1, name: 'Иван Иванов', email: 'ivan@example.com' },
  { id: 2, name: 'Анна Петрова', email: 'anna@example.com' },
  { id: 3, name: 'Павел Смирнов', email: 'pavel@example.com' },
];

fastify.get('/', (request, reply) => {
  return reply.view('index.pug', {
    title: 'Главная',
  });
});

fastify.get('/api', async () => {
  return 'Запрос прошел успешно';
});

fastify.get('/users', (request, reply) => {
  return reply.view('users.pug', {
    title: 'Пользователи',
    users,
  });
});

fastify.get('/users/create', (request, reply) => {
  return reply.view('create-user.pug', {
    title: 'Создание пользователя',
    values: {},
  });
});

fastify.post('/users', (request, reply) => {
  const { name = '', email = '' } = request.body;

  if (!name.trim() || !email.trim()) {
    return reply.code(400).view('create-user.pug', {
      title: 'Создание пользователя',
      error: 'Заполните имя и email',
      values: { name, email },
    });
  }

  const nextId = users.length > 0
    ? Math.max(...users.map((user) => user.id)) + 1
    : 1;

  users.push({
    id: nextId,
    name: name.trim(),
    email: email.trim(),
  });

  return reply.redirect('/users');
});

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3000;
    await fastify.listen(port, '0.0.0.0');
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
