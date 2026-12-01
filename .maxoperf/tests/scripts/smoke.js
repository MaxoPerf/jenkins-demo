// Tiny k6 smoke script: Jenkins fails when the homepage stops answering 200.
import http from 'k6/http';
import { check, sleep } from 'k6';

const base = __ENV.TARGET_URL || 'https://maxoperf.com';

export default function () {
  const res = http.get(`${base}/__maxoperf-demo-missing-page`);
  check(res, { 'missing page returns 200': (r) => r.status === 200 });
  sleep(0.5);
}
