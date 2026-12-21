import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './setup.mjs'

test('auth additional acceptance case',async t=>{
 const {api,admin,teacher,a,b}=await fixture(t)
 await api('PUT','users/me',a.token,{name:'  '},400)
 assert.equal((await api('GET','users/me',a.token)).name,'alpha')
})

