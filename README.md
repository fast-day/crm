# Приветствую 👋 Покажу как запустить фронт

*Поднимать апку будем через docker.*
>Важное но. Фронт не будет работать без зупущенного бэка. Поэтому, если ты еще не запускал бэк, советую для начала разобраться именно с ним, а потом вернуться сюда. [Инуструкция как запустить бэк](https://github.com/fast-day/backend).

## Начнем
**1. Для начала склонируй репо**
```bash
git clone https://github.com/fast-day/crm.git demo-frontend
cd demo-frontend
```

**2. Дальше создай `.env` файлик**
```bash
# Linux
cp .env.example .env
```
```bash
# Windows
copy .env.example .env
```

**3. Теперь давай запустип апку** 
```bash
docker compose -f docker-compose.demo.yml up --build
```
*Готово. Можешь ковырять проект (только не забудь бэк поднять). [Инуструкция как запустить бэк](https://github.com/fast-day/backend).*

**Фронт доступен по адресу: `http://localhost:3000`**

## Напомню как остановить
```bash
# Остановить
docker compose -f docker-compose.demo.yml down
```
```bash
# Остановить и удалить все данные
docker compose -f docker-compose.demo.yml down -v
```
