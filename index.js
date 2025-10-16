const express = require('express');
const app = express();
const host = 'localhost';
const port = 3000;
app.set('views', './views');
app.set('view engine', 'pug');
app.use(express.static('public'));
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
  }
];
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
    services: services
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