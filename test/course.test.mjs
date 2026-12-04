import test from 'node:test';
import assert from 'node:assert/strict';
import {courseTotal} from '../src/course.mjs';
test('calculates multiple seats',()=>assert.equal(courseTotal(2,5000),10000));
test('supports one seat and free courses',()=>{assert.equal(courseTotal(1,5000),5000);assert.equal(courseTotal(100,0),0);});
test('rejects invalid seats',()=>{for(const value of [0,-1,1.5,101,NaN,'2'])assert.throws(()=>courseTotal(value,5000),RangeError);});
test('rejects invalid prices',()=>{for(const value of [-1,Infinity,NaN,'5000'])assert.throws(()=>courseTotal(2,value),RangeError);});
