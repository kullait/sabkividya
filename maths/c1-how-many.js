/* Class 1: first adding and taking away, up to 9 */
{
const on=(a,b)=>`Start at ${Math.max(a,b)} and count on ${Math.min(a,b)} more: ${upto(Math.min(a,b),i=>Math.max(a,b)+i+1).join(', ')}.`,back=(a,b)=>`Start at ${a} and count back ${b}: ${upto(b,i=>a-i-1).join(', ')}.`;
const cover=(e,a,b)=>side(em(e,a),`<div class="big" style="background:var(--tint);border-radius:20px;padding:10px 26px">📦 ?</div>`);
kid('c1-how-many','How Many?','Some things come together and some go away. How many are there now?',[
kl('Putting together',[[side(em('🐦',3),em('🐦',2)),'3 birds sit on a wall. 2 more birds come.'],[em('🐦',5),'Now count all of them: 1, 2, 3, 4, 5. There are 5 birds.'],[big('3 + 2 = 5'),'We write it like this. We say: three <b>plus</b> two is equal to five.']],
 [G.count('4 mangoes and 3 mangoes. Tap as many mangoes as there are together.','🥭',7,9,'4 + 3 = 7.'),G.pick('Which picture shows 2 + 4?','',[addPic('🌼',2,4),addPic('🌼',3,2),addPic('🌼',1,4)],'2 flowers and 4 flowers.','Count each side.'),G.line('The frog is on 5. It hops 3 more. Where does it land?',1,9,5,8,'5 + 3 = 8.')],
 n=>{const e=pick(THINGS)[0],a=R(1,5),b=R(1,Math.min(4,9-a));return nq(n%3?`${a} + ${b} = ☐`:`${a} and ${b} more. How many are there together?`,addPic(e,a,b),a+b,on(a,b),1,10)},
 'Plus means put together and count all.','Put 3 buttons in one hand and 4 in the other. Ask: “How many together?” Open your hands and count.'),
kl('Taking away',[[em('🎈',5),'You have 5 balloons.'],[gone('🎈',5,2),'2 balloons fly away! Cross them out.'],[big('5 − 2 = 3'),'3 are left. We say: five <b>minus</b> two is equal to three.']],
 [G.count('There are 8 bananas. Take away 3. Tap the 3 that go away.','🍌',3,8,'8 − 3 = 5. Five bananas are left.'),G.pick('Which picture shows 6 − 2?','',[gone('🍎',6,2),gone('🍎',6,4),gone('🍎',5,1)],'6 apples, and 2 are crossed out.','Count all of them first. Then count the crossed ones.'),G.line('The frog is on 9. It hops back 4. Where does it land?',1,9,9,5,'9 − 4 = 5.')],
 n=>{const[e,w]=pick(THINGS),a=R(3,9),b=R(1,a-1);return nq(n%3?`${a} − ${b} = ☐`:`There are ${a} ${w}. ${b} go away. How many are left?`,gone(e,a,b),a-b,back(a,b),0,9)},
 'Minus means take away. Count what is left.','Put 7 spoons on the table. Your child closes both eyes. Take some away. “How many did I take? How many are left?”'),
kl('How many are hiding?',[[em('🐱',7),'There are 7 cats.'],[cover('🐱',4,3),'Some cats jump into the box. You still see 4. How many are hiding?'],[big('4 + 3 = 7'),'Count on from 4 to 7: 5, 6, 7. That is 3 cats. <b>3</b> are hiding.']],
 [G.pick('There are 5 fish. You see 2. How many are hiding?',cover('🐟',2),['3','2','5'],'2 + 3 = 5.','Count on from 2 to 5.'),G.pick('There are 8 balls. You see 5. How many are hiding?',cover('⚽',5),['3','4','2'],'5 + 3 = 8.','Count on from 5: 6, 7, 8.'),G.sort('Does it make 6?',['Yes, 6','No'],[['4 + 2',0],['5 + 1',0],['3 + 2',1],['3 + 3',0],['6 + 0',0]],'6 can be made in many ways.')],
 n=>{const[e,w]=pick(THINGS),t=R(4,9),a=R(1,t-1);return n%2?nq(`${a} + ☐ = ${t}`,'',t-a,`Count on from ${a} to ${t}: that is ${t-a}.`,0,9):nq(`There are ${t} ${w}. You see ${a}. How many are hiding?`,cover(e,a),t-a,`Count on from ${a} to ${t}: that is ${t-a}.`,0,9)},
 'To find the hidden part, count on from what you see.','Put 6 coins on the table and cover some with a cup. “How many are under the cup?” Lift the cup and check.')]);
}
