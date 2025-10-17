const express = require('express');
const app = express();
const host = 'localhost';
const port = 3000;

// Настройка шаблонизатора Pug
app.set('views', './views');
app.set('view engine', 'pug');

// Статические файлы
app.use(express.static('public'));

// Данные для шаблонов
const studioData = {
  studioName: 'Photo Studio',
  phone: '+7 (999) 123-45-67',
  email: 'info@photostudio.ru',
  address: 'г. Москва, ул. Примерная, д. 123',
  schedule: 'пн-вс 10:00 - 22:00'
};

const services = [
  { 
    name: 'Портретная съёмка', 
    price: 'от 5 000 ₽', 
    icon: 'camera2',
    features: ['Профессиональный свет', '2 часа съёмки', '10 обработанных фото', 'Все исходные материалы', 'Консультация стилиста']
  },
  { 
    name: 'Семейная съёмка', 
    price: 'от 8 000 ₽', 
    icon: 'people',
    features: ['До 5 человек', '3 часа съёмки', '15 обработанных фото', 'Семейный портрет', 'Детская зона в студии']
  },
  { 
    name: 'Свадебная съёмка', 
    price: 'от 25 000 ₽', 
    icon: 'heart',
    features: ['Весь день съёмки', '2 фотографа', '50+ обработанных фото', 'Свадебный альбом', 'Love-story до свадьбы']
  },
  { 
    name: 'Детская съёмка', 
    price: 'от 6 000 ₽', 
    icon: 'balloon',
    features: ['Игровая зона', '2 часа съёмки', '15 обработанных фото', 'Профессиональный реквизит', 'Ретушь фото']
  },
  { 
    name: 'Бизнес-портреты', 
    price: 'от 4 500 ₽', 
    icon: 'person-badge',
    features: ['Строгий стиль', '1 час съёмки', '5 обработанных фото', 'Ретушь', 'Срочная обработка']
  },
  { 
    name: 'Love Story', 
    price: 'от 7 000 ₽', 
    icon: 'heart-arrow',
    features: ['Романтическая атмосфера', '2 часа съёмки', '20 обработанных фото', '2 локации', 'Love-альбом']
  }
];

const photographers = [
  {
    id: 'ivanov',
    name: 'Иванов Иван Иванович',
    phone: '+7 (999) 123-45-67',
    email: 'ivanov@photostudio.ru',
    experience: '8 лет',
    specialties: ['Портретная съемка', 'Свадебная фотография', 'Семейные фотосессии']
  },
  {
    id: 'pavel',
    name: 'Иванов Павел Васильевич',
    phone: '+7 (999) 234-56-78',
    email: 'pavel@photostudio.ru',
    experience: '6 лет',
    specialties: ['Фэшн-фотография', 'Коммерческая съемка', 'Ретушь']
  },
  {
    id: 'ruzin',
    name: 'Рузин Иван Валерьевич',
    phone: '+7 (999) 345-67-89',
    email: 'ruzin@photostudio.ru',
    experience: '10 лет',
    specialties: ['Пейзажная фотография', 'Архитектура', 'Путешествия']
  },
  {
    id: 'gorin',
    name: 'Горин Антон Георгеевич',
    phone: '+7 (999) 456-78-90',
    email: 'gorin@photostudio.ru',
    experience: '5 лет',
    specialties: ['Детская фотография', 'Reportage', 'Love Story']
  }
];

// Маршруты
app.get('/', (req, res) => {
  res.render('index', {
    ...studioData,
    title: 'Главная - Фотостудия',
    featured: true,
    discount: 15
  });
});

app.get('/portfolio', (req, res) => {
  res.render('portfolio', {
    ...studioData,
    title: 'Портфолио - Фотостудия'
  });
});

app.get('/services', (req, res) => {
  res.render('services', {
    ...studioData,
    title: 'Услуги - Фотостудия',
    services: services,
    discount: 15
  });
});

app.get('/contacts', (req, res) => {
  res.render('contacts', {
    ...studioData,
    title: 'Контакты - Фотостудия',
    photographers: photographers
  });
});

app.get('/record', (req, res) => {
  res.render('record', {
    ...studioData,
    title: 'Запись на съёмку - Фотостудия',
    photographers: photographers
  });
});

app.listen(port, host, function () {
  console.log(`Сервер запущен: http://${host}:${port}`);
});