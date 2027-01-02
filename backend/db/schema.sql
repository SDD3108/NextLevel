-- TODO (Дамир) • Сначала сверьте с Сарой диаграмму в PLAN.md и выберите правила удаления.
-- Начни со справочников platforms и genres. У каждого сгенерированный целочисленный
-- ключ id и обязательное уникальное имя name длиной от 1 до 60 после обрезки.
-- Затем опиши backlog. Нужны автоключ id, title (1…100), status, platform_id, genre_id.
-- Все поля обязательны. Ограничь status тремя значениями из backlogController.
-- Для пары title и platform_id запрети повторы. Обе ссылки ведут на id справочников.
-- Вариант RESTRICT сохраняет прогресс, пока у игры есть ссылка на справочник.
-- Проверь в пустой локальной БД создание трёх таблиц, отказ при дубле, неверном
-- статусе и отсутствующей платформе. Передай Саре названия колонок до работы с seed.
BEGIN;

-- таблица платформ
CREATE TABLE platforms (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(60) NOT NULL UNIQUE,
    CHECK (name = btrim(name) AND name ~ '[^[:space:]]')
);
-- таблица жанров
CREATE TABLE genres (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(60) NOT NULL UNIQUE,
    CHECK (name = btrim(name) AND name ~ '[^[:space:]]')
);
-- таблица backlog для отладки
CREATE TABLE backlog (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title varchar(100) NOT NULL CHECK (title = btrim(title) AND title ~ '[^[:space:]]'),
    status varchar(20) NOT NULL CHECK (status IN ('Plan to play', 'Playing', 'Finished')),
    platform_id integer NOT NULL REFERENCES platforms(id) ON DELETE RESTRICT,
    genre_id integer NOT NULL REFERENCES genres(id) ON DELETE RESTRICT,
    UNIQUE (title, platform_id)
);

CREATE INDEX backlog_platform_idx ON backlog (platform_id);
CREATE INDEX backlog_genre_idx ON backlog (genre_id);

COMMIT;
