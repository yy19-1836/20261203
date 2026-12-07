// 口碑規則：打烊時星等怎麼變
// 對應規則書：「來客數與口碑星等」
// 驗收：npm run check 的「口碑規則」

import { MIN_STARS, MAX_STARS } from '../config.js';

// 輸入：
//   stars        今天開店時的星等
//   satisfied    滿意的客人數
//   neutral      普通的客人數
//   unsatisfied  不滿的客人數
// 回傳：打烊後的新星等
export function updateStars({ stars, satisfied, neutral, unsatisfied }) {
  const total = satisfied + neutral + unsatisfied;
  if (total === 0) return stars;

  // 用「乘以 100」的整數比較，避免小數誤差；由上往下，符合就停
  let change = 0;
  if (satisfied * 100 >= total * 75) {
    change = 1;
  } else if (satisfied * 100 >= total * 60) {
    change = 0.5;
  } else if (satisfied * 100 < total * 15 || unsatisfied * 100 >= total * 40) {
    change = -1;
  } else if (satisfied * 100 < total * 30 || unsatisfied * 100 >= total * 25) {
    change = -0.5;
  }
  return Math.min(MAX_STARS, Math.max(MIN_STARS, stars + change));
}
