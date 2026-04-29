Электронная сервисная книжка «Мой Силант»

Веб-приложение для учета техники, технического обслуживания и рекламаций вилочных погрузчиков.

Установка backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

Установка frontend
cd silant-frontend
npm install
npm run dev

Главная страница:
http://localhost:5173

API:
http://127.0.0.1:8000/api/