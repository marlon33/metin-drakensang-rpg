import assert from 'node:assert/strict';
import en from './src/i18n/en.json' with { type: 'json' };
import pt from './src/i18n/pt.json' with { type: 'json' };
assert.deepEqual(Object.keys(en), Object.keys(pt));
for (const key of Object.keys(en)) {
  const tokens = s => (s.match(/\{\w+\}/g) || []).sort();
  for (const value of [en[key],pt[key]]) assert.deepEqual(tokens(value),tokens(key));
}
for (const [code,login] of [['tr','Giriş Yap'],['pt','Entrar'],['en','Sign in']]) {
  globalThis.localStorage = {getItem:()=>code};
  const {translate,resolveLanguage} = await import('./src/i18n/index.js?'+code);
  assert.equal(translate('Giriş Yap'),login);
  assert.equal(translate('{name} yanına ışınlandın!',{name:'Ada'}).includes('Ada'),true);
  assert.equal(resolveLanguage(null,['fr','pt-BR']),'pt');
  assert.equal(resolveLanguage(null,['de']),'tr');
  assert.equal(resolveLanguage(code,['en-US']),code);
}
console.log(Object.keys(en).length, 'OK');
