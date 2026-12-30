/* Class 1: equal groups and skip counting */
{
const grp=(e,g,k)=>side(...upto(g,()=>`<div style="border:3px solid var(--edge);border-radius:22px;padding:6px 10px">${em(e,k,k>3?Math.ceil(k/2):k)}</div>`));
const GT=[['🧦',2,'socks','pairs'],['🍌',3,'bananas','bunches'],['🎈',4,'balloons','bunches'],['🍎',5,'apples','bags']],sk=(k,g)=>`Count in ${k}s: ${upto(g,i=>k*(i+1)).join(', ')}.`;
kid('c1-times','How Many Times?','The same number again and again. Let’s count faster!',[
kl('Equal groups',[[grp('🧦',3,2),'3 pairs of socks. Each pair has 2 socks. The groups are <b>equal</b>.'],[big('2 + 2 + 2 = 6'),'2 and 2 and 2 make 6. We say: 3 times 2 is 6.'],[side(em('🍎',2),em('🍎',4),em('🍎',3)),'These groups are <b>not</b> equal: 2, 4 and 3.']],
 [G.pick('Which picture has equal groups?','',[grp('🍎',3,3),side(em('🍎',2),em('🍎',4),em('🍎',3))],'Every group has 3.','Count each group.'),G.share('Put 6 sweets on 3 plates. Every plate gets the same.','🍬',6,3,'2 on each plate. 3 times 2 is 6.'),G.pick('How many wheels do 2 cars have?',big('🚗 🚗'),['8','4','6'],'4 and 4 make 8.','One car has 4 wheels.')],
 n=>{const[e,k,w]=GT[n%4],g=R(2,k>3?3:4);return n%2?nq(`${g} groups of ${k}. How many ${w} are there?`,grp(e,g,k),g*k,sk(k,g),1,30):kq('How many groups do you see?',grp(e,g,k),near3(g,1,9),`Count the groups, not the ${w}. There are ${g} groups.`)},
 'Equal groups all have the same number.','Look for pairs and groups at home: shoes, legs of chairs, eggs in a box. “How many chairs? How many legs on each?”'),
kl('Counting in 2s, 5s and 10s',[[grp('👀',4,1),'Each face has 2 eyes. Count in twos: 2, 4, 6, 8.'],[big('🖐️ 🖐️ 🖐️'),'Each hand has 5 fingers. Count in fives: 5, 10, 15.'],[tens(4,0),'Each bundle has ten sticks. Count in tens: 10, 20, 30, 40.']],
 [G.line('Jump in twos. Go to 12.',2,20,2,12,'2, 4, 6, 8, 10, 12.',2),G.order('Count in fives.',['5','10','15','20','25'],'5, 10, 15, 20, 25.'),G.pick('4 hands. How many fingers?',big('🖐️🖐️🖐️🖐️'),['20','15','25'],'5, 10, 15, 20.','Count in fives, one jump for each hand.')],
 n=>{const k=[2,5,10][n%3],g=R(2,k===2?8:6);return n%2?nq(`Count in ${k}s: ${upto(g,i=>k*(i+1)).join(', ')}, ☐`,'',k*(g+1),`${k} more than ${k*g} is ${k*(g+1)}.`,1,99,k):nq(k===2?`${g} birds. Each has 2 legs. How many legs?`:k===5?`${g} hands. Each has 5 fingers. How many fingers?`:`${g} bundles. Each has 10 sticks. How many sticks?`,k===2?em('🐦',g):k===5?em('🖐️',g):tens(g,0),k*g,sk(k,g),1,99,k)},
 'Jump in twos, fives or tens. It is faster than counting one by one.','Count everyone’s shoes in twos. Count everyone’s fingers in fives, or in tens.')]);
}
