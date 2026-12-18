require('dotenv').config();
require('dotenv').config({ path: `.env.${process.env.NODE_ENV || 'development'}`, override: true });

console.log('Режим работы:', process.env.MODE);
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LIST_NUMBER);
