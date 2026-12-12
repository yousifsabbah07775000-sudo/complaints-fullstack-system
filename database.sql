CREATE TABLE complaints (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) DEFAULT 'بدون اسم',
    text TEXT NOT NULL,
    date VARCHAR(50) NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE
);

INSERT INTO complaints (name, text, date)
VALUES ('أحمد محمد', 'انقطاع الإضاءة في الدور الثالث', '١٢/١٢/٢٠٢٦');

INSERT INTO complaints (text, date)
VALUES ('إزعاج مستمر بعد منتصف الليل', '١١/١٢/٢٠٢٦');