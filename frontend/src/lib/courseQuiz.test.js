import test from 'node:test';
import assert from 'node:assert/strict';
import { getCourseQuiz, validateCourseQuiz } from './courseQuiz.js';
const question = () => ({id:'q-1',question:' Pick one? ',options:[' First ', 'Second'],correctIndex:0,explanation:' Why. '});
test('client validates and normalizes authored quizzes, including both size limits', () => {
 const q = question();
 assert.deepEqual(validateCourseQuiz([q]), {});
 assert.deepEqual(getCourseQuiz({quiz:[q]}), [{...q,question:'Pick one?',options:['First','Second'],explanation:'Why.'}]);
 const max = Array.from({length:10},(_,i)=>({...q,id:`q-${i}`,question:'x'.repeat(300),options:['a'.repeat(200),'b','c','d'],correctIndex:3,explanation:'x'.repeat(500)}));
 assert.deepEqual(validateCourseQuiz(max), {});
 assert.equal(getCourseQuiz({quiz:max}).length,10);
 assert.deepEqual(getCourseQuiz({}), []);
});
test('client rejects missing, duplicate, overlong and invalid quiz entries', () => {
 const q = question();
 for (const quiz of [undefined, null, [], Array(11).fill(q), [null], [q,q], [{...q,id:'bad/id'}], [{...q,question:' '}], [{...q,question:'x'.repeat(301)}], [{...q,options:['one']}], [{...q,options:['a','b','c','d','e']}], [{...q,options:['A',' a ']}], [{...q,options:['a',' ']}], [{...q,options:['a',2]}], [{...q,options:['a','b'.repeat(201)]}], ...[null,-1,2,0.5,'0'].map(correctIndex=>[{...q,correctIndex}]), [{...q,explanation:'x'.repeat(501)}], [{...q,explanation:2}]]) {
  assert.ok(Object.keys(validateCourseQuiz(quiz)).length,JSON.stringify(quiz));
  assert.deepEqual(getCourseQuiz({quiz}), []);
 }
});
