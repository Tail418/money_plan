// DB 접속 정보. 비밀번호 같은 값은 코드에 적지 않고 .env 에서 읽는다.
// (sequelize-cli 와 models/index.js 가 둘 다 이 파일을 쓰기 때문에 여기서 직접 .env 를 읽는다.)
require('dotenv').config();

const common = {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false
};

module.exports = {
    development: { ...common, database: process.env.DB_NAME || 'sample' },
    // 테스트는 테이블을 매번 새로 만들기 때문에 개발용 DB와 반드시 이름이 달라야 한다.
    test: { ...common, database: process.env.DB_TEST_NAME || 'sample_test' }
};
