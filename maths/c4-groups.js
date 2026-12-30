/* Class 4: tables, times 10, 100, 1000, multiplying and dividing */
{
const tb9=(a,b)=>tq1(`${a} × ${b}`,a*b,b===9?[['Take 10 times','',`${a} × 10 = [${10*a}]`,'Put a 0.'],['Once less','',`${10*a} − ${a} = [${9*a}]`,'Subtract.']]:b===8||b===6?[[`Take half: ${b/2} times`,'',`${a} × ${b/2} = [${a*b/2}]`,'An easier table.'],['Double it','',`2 × ${a*b/2} = [${a*b}]`,'Add it to itself.']]:[['Take 5 times','',`${a} × 5 = [${5*a}]`,'Half of 10 times.'],['Take 2 times','',`${a} × 2 = [${2*a}]`,'Double.'],['Together','',`${5*a} + ${2*a} = [${7*a}]`,'Add.']]);
kid('c4-groups','Equal Groups','Legs, wheels, petals: many things come in equal groups.',[
kl('Tables from 6 to 9',[[em('🕷️',3,3),'Spiders have 8 legs. 3 spiders: 3 × 8 = <b>24</b> legs.'],[big('8 = 4 + 4'),'8 times is double 4 times. 7 × 4 = 28, so 7 × 8 = <b>56</b>.'],[big('7 = 5 + 2'),'7 times is 5 times and 2 times. 6 × 7 = 30 + 12 = <b>42</b>.'],[big('9 = 10 − 1'),'9 times is 10 times, once less. 8 × 9 = 80 − 8 = <b>72</b>.']],
 [G.order('The table of 7.',['7','14','21','28','35','42'],'Always 7 more.'),G.line('Jump in eights. Where are you after 6 jumps?',0,80,0,48,'6 × 8 = 48.',8),G.pick('Insects have 6 legs. How many legs do 7 insects have?',big('🐜'),['42','36','48'],'7 × 6 = 42.','5 × 6 = 30, and 2 × 6 = 12.')],
 n=>tb9(R(3,10),[6,7,8,9][n%4]),'Build hard tables from easy ones: double, 5 + 2, or 10 − 1.','Say one table while walking, one step for each number.',
 [tb9(8,7),tb9(6,9)]),
kl('Times 10, 100 and 1000',[[pvt(7,70),'7 × 10 = 70. The 7 moves one place to the left, and a <b>0</b> fills the gap.'],[pvt(23,2300),'23 × 100 = 2300. Two places, two zeros.'],[big('8000 ÷ 1000 = 8'),'Dividing goes back: the zeros disappear again.']],
 [G.sort('What is the answer?',['400','4000'],[['4 × 100',0],['4 × 1000',1],['40 × 10',0],['40 × 100',1]],'Count the zeros.'),G.pick('How many ₹100 notes make ₹3000?',money([100]),['30','3','300'],'30 × 100 = 3000.','3000 without two zeros.')],
 n=>{const a=R(3,99),p=n%3===2&&a<10?1000:[10,100][n%2];return n<4?tq1(`${a} × ${p}`,a*p,[['Count the zeros','',`${p} has [${String(p).length-1}] ${p===10?'zero':'zeros'}`,'Look at the number.'],['Move the digits','',`${a} × ${p} = [${a*p}]`,'Put the zeros at the end.']]):tq1(`${a*p} ÷ ${p}`,a,[['Count the zeros','',`${p} has [${String(p).length-1}] ${p===10?'zero':'zeros'}`,'Look.'],['Move back','',`${a*p} ÷ ${p} = [${a}]`,'Leave out that many zeros.']])},
 'Times 10: one zero. Times 100: two. Times 1000: three.','How many ₹10 notes are ₹500? How many ₹100 notes are ₹2000?',
 [tq1('46 × 100',4600,[['Count the zeros','','100 has [2] zeros','Look.'],['Move the digits','','46 × 100 = [4600]','Two zeros at the end.']])]),
kl('Multiplying bigger numbers',[[side(cap(grid(4,10,()=>F1,'4 rows of 10'),'4 × 10'),cap(grid(4,3,()=>F2,'4 rows of 3'),'4 × 3')),'4 × 13: split it! 40 and 12 make <b>52</b>.'],[big('6 × 24 = 120 + 24'),'6 × 20 = 120, 6 × 4 = 24. Together <b>144</b>.'],[big('3 × 125'),'300 + 60 + 15 = <b>375</b>. It works with hundreds too.']],
 [G.pick('7 × 15. Which split is right?','',['70 + 35','70 + 5','15 + 7'],'7 × 10 and 7 × 5: 105.','Both parts are taken 7 times.'),G.pick('A good guess for 6 × 48?','',['about 300','about 30','about 540'],'6 × 50 = 300.','48 is almost 50.')],
 n=>mulQ(n>4?R(102,249):R(12,89),R(3,8),n%3===1?'':''),'Split the big number. Multiply each part. Add.','A box has 24 biscuits. How many are in 5, 6 or 8 boxes?',
 [mulQ(37,6),mulQ(142,5)]),
kl('Dividing, with some left over',[[em('🍪',14,7),'14 biscuits, 4 on each plate. 3 plates are full, <b>2 are left</b>.'],[big('14 = 3 × 4 + 2'),'We write 14 ÷ 4 = 3, and 2 left. The rest is always smaller than 4.'],[big('96 ÷ 4'),'Bigger numbers: share in parts. 80 ÷ 4 = 20, 16 ÷ 4 = 4. Together <b>24</b>.']],
 [G.share('Share 18 among 3.','🍪',18,3,'18 ÷ 3 = 6.'),G.sort('Is something left over?',['Nothing left','Something left'],[['20 ÷ 5',0],['22 ÷ 5',1],['24 ÷ 6',0],['25 ÷ 6',1]],'Think of the table.'),G.pick('23 children, 4 in one auto. How many autos do they need?',big('🛺'),['6','5','4'],'5 autos take 20. The last 3 need one more!','What about the children who are left?')],
 n=>{const d=R(3,9),q=n<4?R(3,9):R(12,28);return divQ(d*q+(n%2?R(1,d-1):0),d)},
 'Find the biggest number in the table that fits. The rest stays over.','Deal 20 cards or stones to 3, 4, 6 people. How many are left each time?',
 [divQ(38,5),divQ(84,6)])]);
}
