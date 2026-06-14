CREATE TABLE User(
    id int primary key auto_increment,
    firstName varchar(100) NOT NULL,
    lastName varchar(100) NOT NULL,
    age int NOT NULL,
    email varchar(250) UNIQUE NOT NULL,
    password varchar(250) NOT NULL,
    createdAt timestamp default current_timestamp,
    updatedAt timestamp default current_timestamp ON UPDATE current_timestamp
)

ALTER TABLE User ADD isActive boolean default true