CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS complaints (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) DEFAULT 'بدون اسم',
    text TEXT NOT NULL,
    date VARCHAR(50) NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO complaints (name, text, date, user_id)
VALUES
    ('أحمد محمد', 'انقطاع الإضاءة في الدور الثالث', '١٢/١٢/٢٠٢٦', NULL),
    ('بدون اسم', 'إزعاج مستمر بعد منتصف الليل', '١١/١٢/٢٠٢٦', NULL);