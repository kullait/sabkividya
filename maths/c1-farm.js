/* Class 1: adding and taking away up to 20 */
{
const V20=[['🥕','carrots'],['🍅','tomatoes'],['🌽','corn cobs'],['🥔','potatoes'],['🍆','brinjals']];
const mk10=(a,b)=>{const x=Math.max(a,b),y=Math.min(a,b),t=x+y;return t>10&&x<10?`${x} needs ${10-x} more to make 10. Take it from the ${y}. Then ${t-10} are left. 10 and ${t-10} is ${t}.`:`Start at ${x} and count on ${y}: ${t}.`};
const bk=(a,b)=>`Start at ${a} and count back ${b}: ${upto(b,i=>a-i-1).join(', ')}.`;
kid('c1-farm','Vegetable Farm','The farm is full of vegetables. Let’s pick them and count!',[
kl('Adding up to 20',[[side(em('🥕',8),big('+'),em('🥕',5)),'8 carrots and 5 carrots. Do we have to count all of them?'],[side(em('🥕',10),em('🥕',3)),'No! Move 2 carrots to the 8. Now you have a full 10, and 3 more.'],[big('8 + 5 = 13'),'10 and 3 is 13. So 8 + 5 = 13. Make a ten first!']],
 [G.line('The frog is on 9. It hops 4 more. Where does it land?',1,20,9,13,'9 + 4 = 13.'),G.pick('9 + 6. First give 1 to the 9. What do you have now?',side(em('🍅',9),em('🍅',6)),['10 + 5','10 + 6','9 + 5'],'10 + 5 = 15. So 9 + 6 = 15.','The 6 gives 1 away. So it becomes 5.'),G.count('7 + 7. Tap that many potatoes.','🥔',14,20,'7 + 7 = 14.')],
 n=>{const e=pick(V20)[0],a=n%2?R(6,9):R(10,15),b=n%2?R(11-a,9):R(1,5);return nq(`${a} + ${b} = ☐`,addPic(e,a,b),a+b,mk10(a,b),5,20)},
 'Make a ten first. Then add the rest.','Use 20 beans. Make a pile of 9 and a pile of 5. Move one bean to make 10. How many altogether?'),
kl('Taking away up to 20',[[em('🌽',13),'There are 13 corn cobs in the basket.'],[gone('🌽',13,4),'We cook 4 of them. First take 3 away. That leaves 10. Then take 1 more.'],[big('13 − 4 = 9'),'9 are left.']],
 [G.line('The frog is on 15. It hops back 5. Where does it land?',1,20,15,10,'15 − 5 = 10.'),G.line('The frog is on 12. It hops back 4. Where does it land?',1,20,12,8,'12 − 4 = 8.'),G.pick('16 − 6. Which number is left?',tens(1,6),['10','6','9'],'Take away the 6 single sticks. One ten is left.','Take away all the single sticks.')],
 n=>{const[e,w]=pick(V20),a=R(11,20),b=n%2?R(1,Math.max(1,a-10)):R(2,6);return nq(n%3?`${a} − ${b} = ☐`:`There are ${a} ${w}. ${b} are sold. How many are left?`,gone(e,a,b),a-b,bk(a,b),0,20)},
 'Go back to 10 first. Then take away the rest.','Count backwards from 20 while you walk down some steps or jump on the spot.'),
kl('Add or take away?',[[side(em('🍅',6),big('+'),em('🍅',4)),'“4 <b>more</b> tomatoes come.” Now there are more than before. We add.'],[gone('🍅',10,4),'“4 tomatoes are <b>eaten</b>.” Now there are fewer than before. We take away.'],[big('🤔'),'Ask yourself: Will there be more, or fewer? Then you know what to do.']],
 [G.sort('Add or take away?',['Add','Take away'],[['3 more birds come.',0],['2 balloons fly away.',1],['We eat 4 apples.',1],['Sonu gets 5 more stickers.',0]],'You listened well.'),G.pick('9 goats are on the farm. 3 go home. Which sum fits?',em('🐐',9),['9 − 3','9 + 3','3 + 3'],'Goats go away, so there are fewer. 9 − 3 = 6.','Are there more goats or fewer now?'),G.pick('There are 7 eggs. The hen lays 2 more. Which sum fits?',em('🥚',7),['7 + 2','7 − 2','2 + 2'],'There are more eggs now. 7 + 2 = 9.','Are there more eggs or fewer now?')],
 n=>{const[e,w]=pick(V20),a=R(6,12),b=R(2,5),s=pick(['Noor','Kiran','Sonu','Jyoti']);return n%2?nq(`${s} has ${a} ${w} and picks ${b} more. How many are there now?`,em(e,a),a+b,`More come, so we add. ${a} + ${b} = ${a+b}.`,1,20):nq(`${s} has ${a} ${w} and gives ${b} to a friend. How many are left?`,em(e,a),a-b,`Some go away, so we take away. ${a} − ${b} = ${a-b}.`,1,20)},
 'If more come, add. If some go away, take away.','Tell small stories while you cook: “I had 8 onions. I used 3.” Your child says: add or take away? And how many?')]);
}
