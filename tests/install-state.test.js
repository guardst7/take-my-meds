import test from 'node:test';
import assert from 'node:assert/strict';
import {isInstalledDisplay} from '../src/install-state.js';

test('installed standalone display is detected',()=>{
  assert.equal(isInstalledDisplay({navigator:{},matchMedia:()=>({matches:true})}),true);
});

test('iOS standalone mode is detected without display-mode support',()=>{
  assert.equal(isInstalledDisplay({navigator:{standalone:true}}),true);
});

test('ordinary browser tab remains eligible to show installation',()=>{
  assert.equal(isInstalledDisplay({navigator:{},matchMedia:()=>({matches:false})}),false);
});
