const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const protegida = require('../extension/regras');
const ativa = {id:1,windowId:1,active:true,splitViewId:0};
const alvo = {id:2,windowId:1,active:false};
const guards = [{active:true},{discarded:true},{pinned:true},{audible:true},{autoDiscardable:false},{splitViewId:0}];
for (const props of guards) assert.ok(protegida({...alvo,...props},ativa));
assert.ok(!protegida(alvo,ativa));
assert.ok(protegida(alvo,null));

const noop = {addListener(){},removeListener(){}};
let listener, atual, replaced;
const calls = [];
const chrome = {
  runtime:{id:'lab',getURL:s=>s,onInstalled:noop,onMessage:{addListener:f=>listener=f}},
  contextMenus:{onClicked:noop},windows:{onRemoved:noop},
  tabs:{
    onReplaced:{addListener:f=>replaced=f,removeListener(){}},
    get:async()=>atual,
    query:async q=>q.active ? [ativa] : [ativa,atual,{...alvo,id:3}],
    discard:async id=>{
      calls.push(id);
      atual = {...atual,id:4,discarded:true};
      replaced(4,id);
      throw Error('API error after replacement');
    }
  }
};
const ctx = vm.createContext({chrome,protegida,importScripts(){},console,setTimeout});
vm.runInContext(fs.readFileSync(__dirname+'/../extension/menu.js','utf8'),ctx);
const sender = {id:'lab',url:'painel.html'};
const msg = {acao:'outras',ids:[2,2],windowId:1};
assert.equal(listener(msg,{...sender,url:'wrong'},assert.fail),undefined);
assert.equal(listener({...msg,ids:null},sender,assert.fail),undefined);
async function run(){
  for (const props of [...guards,{windowId:2}]) {
    atual = {...alvo,...props};
    const result = await new Promise(resolve=>listener(msg,sender,resolve));
    assert.equal(result.ignoradas,1);
  }
  assert.deepEqual(calls,[]);
  atual = alvo;
  const result = await new Promise(resolve=>listener(msg,sender,resolve));
  assert.equal(result.total,1);
  assert.equal(result.errosApi,1);
  assert.deepEqual(calls,[2]);
  console.log('OK');
}
run().catch(e=>{console.error(e);process.exitCode=1});
