import test from 'node:test';
import assert from 'node:assert/strict';
import { courseInput } from '../utils/courseInput.js';
const question = () => ({id:'q-1',question:' Pick one? ',options:[' First ', 'Second'],correctIndex:0,explanation:' Why. ',ignored:true});
const body = quiz => ({courseTitle:'Sample course',courseDescription:'Sample description.',category:'Programming',level:'Beginner',img:'https://example.com/image.png',instructor:'Teacher',createdBy:'teacher',courseContent:[{chapterId:'chapter',chapterTitle:'Start',chapterContent:[{lectureId:'lesson',lectureTitle:'Sample lesson',lectureUrl:'https://youtu.be/PkZNo7MFNFg',lectureDuration:1}]}],quiz});
test('server preserves normalized quiz fields only and accepts size limits', () => {
 const q=question();
 assert.deepEqual(courseInput(body([q])).quiz,[{id:'q-1',question:'Pick one?',options:['First','Second'],correctIndex:0,explanation:'Why.'}]);
 const max=Array.from({length:10},(_,i)=>({...q,id:`q-${i}`,question:'x'.repeat(300),options:['a'.repeat(200),'b','c','d'],correctIndex:3,explanation:'x'.repeat(500)}));
 assert.equal(courseInput(body(max)).quiz.length,10);
 const {explanation,...optional}=q;
 assert.equal(courseInput(body([optional])).quiz[0].explanation,'');
});
test('server rejects malformed quiz fields with a safe 400 error', () => {
 const q=question();
 for(const quiz of [undefined,null,[],Array(11).fill(q),[null],[q,q],[{...q,id:'bad/id'}],[{...q,question:' '}],[{...q,question:'x'.repeat(301)}],[{...q,options:['one']}],[{...q,options:['a','b','c','d','e']}],[{...q,options:['A',' a ']}],[{...q,options:['a',' ']}],[{...q,options:['a',2]}],[{...q,options:['a','b'.repeat(201)]}],...[null,-1,2,0.5,'0'].map(correctIndex=>[{...q,correctIndex}]),[{...q,explanation:'x'.repeat(501)}],[{...q,explanation:2}]]) {
  assert.throws(()=>courseInput(body(quiz)),error=>error.status===400 && /quiz questions/.test(error.message));
 }
});
