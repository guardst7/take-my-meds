import test from 'node:test';
import assert from 'node:assert/strict';
import {checkForUpdate} from '../src/update-check.js';

test('offline startup skips the update request',async()=>{
  let calls=0;
  const result=await checkForUpdate({onLine:false,serviceWorker:{getRegistration(){calls++;}}});
  assert.equal(result.state,'offline');
  assert.equal(calls,0);
});

test('online startup checks the current service worker registration',async()=>{
  let calls=0;
  const registration={waiting:null,installing:null,async update(){calls++;}};
  const result=await checkForUpdate({onLine:true,serviceWorker:{async getRegistration(){return registration;}}});
  assert.equal(result.state,'none');
  assert.equal(result.registration,registration);
  assert.equal(calls,1);
});

test('a downloaded update is reported ready without activating it',async()=>{
  const worker={},registration={waiting:worker,async update(){}};
  const result=await checkForUpdate({onLine:true},registration);
  assert.equal(result.state,'ready');
  assert.equal(result.registration.waiting,worker);
});
