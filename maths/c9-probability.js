{
const F=(a,b)=>{const g=gcd(a,b)||1;return[a/g,b/g]};
const fin=(a,b)=>{const[p,q]=F(a,b);return[`{[${p}]/[${q}]}`,`{${p}/${q}}`]};
const pr=(q,f,n,s1,s2,pic)=>{const[A,t]=fin(f,n),[p,r]=F(f,n);return prob(q,A,t,[['Count everything that can happen',s1,`All = [${n}]`,'Count every possible result.',pic],['Count what you want',s2,`Wanted = [${f}]`,'Count only the good ones.'],['Write the fraction','Wanted over all.',`{${f}/${n}}`+(p!==f?` = {[${p}]/[${r}]}`:` : top [${p}], bottom [${r}]`),p!==f?`Divide both by ${f/p}.`:'Copy the two numbers.']],{eq:1,trap:v=>v[0]*(n-f)===v[1]*f&&f!==n-f?'The bottom must be <b>all</b> results, not only the others.':v[0]>v[1]?'A probability can’t be more than 1.':''})};
const balls=(r,b,g)=>svg(260,60,[...Array(r).fill('#b8474a'),...Array(b).fill('#44749f'),...Array(g).fill('#66936c')].map((c,i)=>dot(16+i%12*21,16+Math.floor(i/12)*24,9,c)).join(''),`${r} red, ${b} blue, ${g} green balls`);
const bag=(r,b,g,k)=>{const n=r+b+g,f=[r,b,g][k],c=['red','blue','green'][k];return pr(`A bag has ${r} red, ${b} blue and ${g} green balls. You take one without looking. What is the probability of ${c}?`,f,n,`${r} + ${b} + ${g}.`,`Only the ${c} ones.`,balls(r,b,g))};
const DI=[['an even number',3,'2, 4 and 6.'],['a number greater than 4',2,'5 and 6.'],['a 3',1,'Only one side.'],['a prime number',3,'2, 3 and 5.'],['less than 6',5,'1, 2, 3, 4 and 5.'],['a multiple of 3',2,'3 and 6.']];
const die=i=>pr(`You roll a dice. What is the probability of ${DI[i][0]}?`,DI[i][1],6,'1, 2, 3, 4, 5, 6.',DI[i][2]);
const exp=(n,f,w)=>pr(`${w[0]} ${n} times. ${w[1]} ${plural(f,'time')}. What is the experimental probability?`,f,n,'How often was it tried?','How often did it happen?');
const EX=[['A drawing pin was thrown','It landed point up'],['A coin was tossed','It showed heads'],['A bus was observed','It was late'],['A player took a penalty kick','It was a goal']];
const not=(a,b)=>{const[A,t]=fin(b-a,b);return prob(`The probability of rain is {${a}/${b}}. What is the probability of no rain?`,A,t,[['All together make 1','Either it rains or it doesn’t.',`1 = {[${b}]/${b}}`,'Top and bottom are equal.'],['Take the rain away','',`{${b}/${b}} − {${a}/${b}} = {[${b-a}]/${b}}`,`${b} − ${a}`]],{eq:1})};
const TWO=[['two heads',1,['HH']],['exactly one head',2,['HT','TH']],['at least one head',3,['HH','HT','TH']],['no head',1,['TT']]];
const coins2=i=>pr(`You toss two coins. What is the probability of ${TWO[i][0]}?`,TWO[i][1],4,'HH, HT, TH, TT. HT and TH are different.',TWO[i][2].join(', ')+'.');
const cube=s=>{let c=0;for(let a=1;a<7;a++)for(let b=1;b<7;b++)if(a+b===s)c++;return c};
const tab=s=>svg(230,230,upto(36,i=>{const a=i%6+1,b=Math.floor(i/6)+1,h=a+b===s;return`<rect x="${20+(a-1)*34}" y="${20+(b-1)*34}" width="34" height="34" fill="${h?F1:'var(--bg)'}" stroke="var(--edge)" stroke-width="1.5"/>`+tx(37+(a-1)*34,42+(b-1)*34,a+b,13,h?D1:'var(--ink)')}).join('')+upto(6,i=>tx(37+i*34,14,i+1,12)+tx(10,42+i*34,i+1,12)).join(''),'table of sums of two dice');
const dice2=s=>pr(`You roll two dice. What is the probability that the sum is ${s}?`,cube(s),36,'6 results for the first, 6 for the second: 6 × 6.','Look for this sum in the table.',tab(s));
const LV=['Impossible','Less than half','Exactly half','More than half','Certain'];
chapter('c9-probability','Introduction to Probability',9,7,'Will it rain? Will it be a six? Chance can be measured with a number from 0 to 1.',[
les('From 0 to 1',Th('How likely is it that a rolled dice shows a number less than 7?',['{1/2}','1, it is certain'],1,'Every number on a dice is less than 7. Certain is 1, impossible is 0.'),
 choose('Think of a scale from 0 (it can’t happen) to 1 (it always happens). Place each event on it.',LV,'0 is impossible, {1/2} is even chances, 1 is certain.',[['A coin shows heads.',2,'Two equal sides.','{1/2}.'],['A dice shows 8.',0,'Which numbers does it have?','0.'],['A dice shows more than 1.',3,'2, 3, 4, 5, 6.','{5/6}.'],['Tomorrow comes after today.',4,'Think about it!','1.'],['A dice shows 6.',1,'One side of six.','{1/6}.']]),
 [die(0),die(1),not(3,10)],i=>i%3===2?not(R(1,9),10):die(R(0,5)),
 ['Two counts and one fraction.',['Count all equally likely results.','Count the wanted ones.','Wanted ÷ all.','Not happening: 1 − probability.'],die(4)],
 ['Probability = wanted ÷ all','It is always from 0 to 1.'],'An answer greater than 1 is always wrong.','Weather reports, games and insurance.','Say how likely five things today are, from 0 to 1.'),
les('Balls in a bag',Th('A bag has 3 red and 5 blue balls. What is the chance of red?',['{3/5}','{3/8}'],1,'There are 8 balls in all. The bottom is all of them.',balls(3,5,0)),
 P('You fill a bag with red and blue balls and take one without looking. Below you see the probability of red.',{r:1,b:1},[['r','Red',0,10],['b','Blue',0,10]],s=>balls(s.r,s.b,0)+(s.r+s.b?eqn(`Red: {${s.r}/${s.r+s.b}}`):'<p>The bag is empty.</p>'),'Only the ratio matters, not how many balls there are.',[
  ['Make red exactly {3/4}.',s=>s.r+s.b>0&&4*s.r===3*(s.r+s.b),'3 red for each blue.','3 of every 4 must be red.'],['Make blue certain.',s=>s.r===0&&s.b>0,'No red at all.','Take out every red ball.'],['Make red {2/5} with 4 red balls.',s=>s.r===4&&s.b===6,'4 of 10.','{4/10} = {2/5}',{r:1,b:1}]]),
 [bag(3,5,0,0),bag(4,6,2,2),bag(5,3,2,1)],()=>bag(R(1,8),R(1,8),R(1,7),R(0,2)),
 ['Add all the balls before anything else.',['All = add every colour.','Wanted colour on top.','Simplify.'],bag(6,8,4,0)],
 ['The bottom is always ALL.'],'3 red and 5 blue: red is {3/8}, not {3/5}.','Lotteries, medical tests and quality checks.','Put coloured buttons in a bag. Guess, then test 20 times.'),
les('Try it: experiments',Th('You toss a coin 10 times. Must it show heads exactly 5 times?',['Yes','No, but with many tosses it gets close to half'],1,'Chance is wild in few trials and calm in many.'),
 P('The computer tosses a coin for you. The first slider goes up to 10,000 tosses. The second one starts a new try. The picture shows the share of heads. The line in the middle is one half.',{n:1,k:1},[['n','Number of tosses',1,7,['10','30','100','300','1,000','3,000','10,000']],['k','Try again',1,20]],s=>{const N=[10,30,100,300,1000,3000,10000][s.n-1];let x=(s.k*7919+s.n*104729)%2147483647,h=0;for(let i=0;i<N;i++){x=x*48271%2147483647;if(x>1073741823)h++}const p=h/N;return svg(300,60,`<rect x="10" y="12" width="280" height="24" fill="var(--card)" stroke="var(--edge)" stroke-width="2"/><rect x="10" y="12" width="${280*p}" height="24" fill="${F1}"/>`+ln(150,6,150,44,'#b8474a',3)+tx(150,57,'half',12),'share of heads')+eqn(`${h} heads in ${N}: ${(100*p).toFixed(1)}%`)},'With more trials the share tends to get closer to the true probability. It can still move away for a while.',[
  ['Toss 1000 times or more.',s=>s.n>=5,'It is very near 50%.','Move the first slider to 1,000 or more.'],['Go back to 10 tosses and start a new try. How far from one half can it be?',s=>s.n===1&&s.k>1,'With few tosses it jumps around.','Set the tosses to 10 and move “Try again”.']]),
 [exp(50,30,EX[0]),exp(200,96,EX[1]),exp(40,10,EX[2])],()=>{const n=R(2,20)*10;return exp(n,R(1,n-1),pick(EX))},
 ['Experimental: count what really happened.',['Times it happened ÷ times you tried.','More trials give a better value.'],exp(120,84,EX[3])],
 ['Experimental probability = happened ÷ tried'],'After 5 heads the coin has no memory. The next toss is still {1/2}.','Cricket statistics and medicine trials.','Throw a paper cup 50 times. How often does it stand?'),
les('Two things at once',Th('Two coins: is “one head and one tail” as likely as “two heads”?',['Yes','No, it is twice as likely'],1,'HT and TH are two different ways.'),
 P('Two dice are rolled. The table shows all 36 possible pairs and their sums. The sum you choose is marked. Count how many squares have it.',{s:2},[['s','Sum',1,13]],s=>tab(s.s)+eqn(`${cube(s.s)} of 36`),'Middle sums have many ways. Extreme sums have few.',[
  ['Find the most likely sum.',s=>s.s===7,'7 has 6 ways.','Look for the longest diagonal.'],['Find an impossible sum.',s=>s.s===1||s.s===13,'0 ways, probability 0.','Below 2 or above 12.']]),
 [coins2(1),coins2(2),dice2(7)],i=>i%3===0?coins2(R(0,3)):dice2(R(2,12)),
 ['List or draw a table. Never guess.',['Two coins: 4 results.','Two dice: 36 results.','Three coins: 8 results.'],dice2(9)],
 ['Multiply the numbers of results: 2 × 2 = 4, 6 × 6 = 36.'],'HT and TH count as two results.','Board games and codes.','Roll two dice 36 times. Which sum comes most often?')
]);
}
