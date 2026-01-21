drop database if exists LibraryManagement
CREATE DATABASE LibraryManagement
GO

USE LibraryManagement
GO

drop table Books
CREATE TABLE Books (
    bookid INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100),
    description NVARCHAR(512),
    price DECIMAL(18,2),
    note NVARCHAR(128)
)
GO

INSERT INTO Books(name, description, price, note)
VALUES
(N'Toán cao cấp', N'Kiến thức toán đại học', 10000, N'Update'),
(N'Kỹ thuật lập trình', N'Lập trình cơ bản', 20000, N'New'),
(N'Lập Trình Mobile', N'Lập Trình Cơ Bản', 30000, N'New')
GO
