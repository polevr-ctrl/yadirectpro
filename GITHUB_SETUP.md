# 📚 Пошагово: Как добавить проект на GitHub и развернуть

## Шаг 1️⃣ — Создай аккаунт на GitHub

1. Зайди на **github.com**
2. Нажми **Sign up** → введи email, пароль
3. Подтверди почту

## Шаг 2️⃣ — Установи Git на компьютер

### На Windows
1. Скачай https://git-scm.com/download/win
2. Установи (везде жми Next)
3. Открой **Git Bash** (новая программа)

### На Mac
```bash
brew install git
```

### На Linux
```bash
sudo apt install git
```

**Проверь установку:**
```bash
git --version
```

## Шаг 3️⃣ — Первая настройка Git

Открой терминал/Git Bash и выполни:
```bash
git config --global user.name "Роман"
git config --global user.email "polev_r@mail.ru"
```

## Шаг 4️⃣ — Создай репо на GitHub

1. На GitHub нажми **+** (в верхнем правом углу) → **New repository**
2. Назови его: `yadirectpro`
3. Описание: `Лендинг для директолога Романа`
4. Выбери **Public** (чтобы все видели)
5. Нажми **Create repository**

GitHub даст тебе URL вида:
```
https://github.com/USERNAME/yadirectpro.git
```

## Шаг 5️⃣ — Загрузи файлы на GitHub

Открой терминал в папке с файлами (`index.html`, `style.css`, `script.js`):

```bash
# Инициализируй гит в папке
git init

# Добавь все файлы
git add .

# Первый коммит (сохранение)
git commit -m "🚀 Initial commit - ЯДиректПро лендинг"

# Подключись к своему репо
git remote add origin https://github.com/USERNAME/yadirectpro.git

# Переименуй ветку на main
git branch -M main

# Загрузи на GitHub
git push -u origin main
```

**Готово! Теперь твои файлы на GitHub** ✅

## Шаг 6️⃣ — Развернуть сайт (выбери один вариант)

### ☁️ Вариант А: Vercel (РЕКОМЕНДУЮ!)

**Самый быстрый способ:**

1. Зайди на **vercel.com**
2. Sign up with GitHub
3. Нажми **Import Project** → вставь URL репо
4. Нажми **Deploy**

**Сайт будет:** `https://yadirectpro.vercel.app`

### 🐙 Вариант Б: GitHub Pages

1. На странице репо: **Settings** → **Pages**
2. Source: выбери **main branch**
3. Нажми **Save**

**Сайт будет:** `https://USERNAME.github.io/yadirectpro/`

### 🚀 Вариант В: Netlify

1. Зайди на **netlify.com** → **New site from Git**
2. Выбери GitHub → авторизируйся
3. Выбери репо `yadirectpro`
4. Нажми **Deploy site**

**Сайт будет:** `https://yadirectpro.netlify.app`

---

## Шаг 7️⃣ — Обновлять файлы потом (если меняешь)

Если изменил `index.html` или другие файлы:

```bash
git add .
git commit -m "Обновил кейсы и тарифы"
git push
```

Сайт обновится сам за 1-2 минуты!

---

## 🆘 Если что-то не работает

### Ошибка: "fatal: not a git repository"
```bash
git init
```

### Ошибка: "Permission denied (publickey)"
Генерируй SSH ключ:
```bash
ssh-keygen -t ed25519 -C "polev_r@mail.ru"
# Скопируй вывод → GitHub Settings → SSH Keys → Add Key
```

### Сайт не обновляется
```bash
# Очисти кэш
git rm --cached -r .
git add .
git commit -m "Очистка кэша"
git push
```

---

## ✅ Итоговый чек-лист

- [ ] Аккаунт GitHub создан
- [ ] Git установлен
- [ ] Репо создано на GitHub
- [ ] Файлы загружены (`git push`)
- [ ] Сайт развёрнут (Vercel/GitHub Pages/Netlify)
- [ ] Работает форма (проверь отправку)
- [ ] Метрика подключена

**Готово к запуску в Яндекс.Директ!** 🎯
