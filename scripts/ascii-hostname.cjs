/* eslint-disable @typescript-eslint/no-require-imports */
// 컴퓨터 이름이 한글이면 Vercel CLI가 HTTP 헤더 오류를 냄 → 영문 이름으로 대체
const os = require("os");
const real = os.hostname();
if (/[^\x00-\x7F]/.test(real)) os.hostname = () => "school-pc";
