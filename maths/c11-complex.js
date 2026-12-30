/* Class 11: complex numbers */
{
const ci=(a,b)=>`${a?m(a):''}${b?`${a?(b<0?' − ':' + '):b<0?'−':''}${Math.abs(b)===1?'':Math.abs(b)}i`:''}`||'0',an=(a,b)=>`[${m(a)}] ${b<0?'−':'+'} [${Math.abs(b)}] i`,PW=['1','i','−1','−i'];
const arg=(l,n=8)=>plane(n,l.flatMap(([a,b,t,c])=>[['s',0,0,a,b,c||'#b8474a'],['p',a,b,t||'',c||'#b8474a']]),'complex plane');
const ip=n=>{const r=n%4;return ask(`What is i${us(n)}?`,PW,r,[['Divide by 4','Every 4 steps it starts again.',`${n} ÷ 4 leaves [${r}]`,`${4*Math.floor(n/4)} is the last multiple of 4.`],['Read the list','i⁰ = 1, i¹ = i, i² = −1, i³ = −i',`i${us(n)} = i${us(r)} = ${PW[r]}`]],`The rest is ${r}.`)};
const ad=(a,b,c,d,k)=>{const x=k?a-c:a+c,y=k?b-d:b+d;return pq(`(${ci(a,b)}) ${k?'−':'+'} (${ci(c,d)})`,an(x,y),[['The real parts','',`${m(a)} ${k?'−':'+'} ${br(c)} = [${m(x)}]`,k?'Minus minus is plus.':'Add.'],['The i parts','',`${m(b)} ${k?'−':'+'} ${br(d)} = [${m(y)}]`,'Only the numbers in front of i.']])};
const mu=(a,b,c,d)=>{const x=a*c-b*d,y=a*d+b*c;return pq(`(${ci(a,b)})(${ci(c,d)})`,an(x,y),[['Multiply each with each','',`${m(a*c)}, [${m(a*d)}] i, [${m(b*c)}] i, [${m(b*d)}] i²`,'Four small products.'],['i² = −1','So the last product changes its sign.',`${m(a*c)} ${sg(-b*d)} = [${m(x)}]`,'Real part.'],['The i parts','',`${m(a*d)} ${sg(b*c)} = [${m(y)}]`,'Add.']],{trap:v=>v[0]===a*c+b*d?'Remember: i² = −1.':''})};
const mo=(a,b)=>pq(`Find |${ci(a,b)}|.`,`[${Math.hypot(a,b)}]`,[['Square both parts','Without the i.',`${br(a)}² + ${br(b)}² = [${a*a+b*b}]`,'Squares are never negative.'],['Take the root','',`√${a*a+b*b} = [${Math.hypot(a,b)}]`,'Which number times itself?']],{pic:Math.max(Math.abs(a),Math.abs(b))<13?arg([[a,b]],Math.max(Math.abs(a),Math.abs(b))+2):''});
const dv=(c,d,x,y)=>{const a=c*x-d*y,b=c*y+d*x,n=c*c+d*d;return pq(`Divide: {${ci(a,b)}/${ci(c,d)}}`,an(x,y),[['Multiply above and below by the conjugate',`The conjugate of ${ci(c,d)} is ${ci(c,-d)}.`,`Below: ${br(c)}² + ${br(d)}² = [${n}]`,'(c + di)(c − di) = c² + d²'],['Above, the real part','',`${br(a)} × ${br(c)} + ${br(b)} × ${br(d)} = [${m(a*c+b*d)}]`,'Multiply out, i² = −1.'],['Above, the i part','',`${br(b)} × ${br(c)} − ${br(a)} × ${br(d)} = [${m(b*c-a*d)}]`,'Multiply out.'],['Divide both','',`${m(a*c+b*d)} ÷ ${n} = [${m(x)}] and ${m(b*c-a*d)} ÷ ${n} = [${m(y)}]`,`Divide by ${n}.`]])};
const qc=(p,q)=>{const b=-2*p,c=p*p+q*q,D=b*b-4*c;return pq(`Solve ${pl([1,b,c])} = 0.`,`x = [${m(p)}] ± [${q}] i`,[['Find D','',`D = ${br(b)}² − 4 × ${c} = [${m(D)}]`,'b² − 4ac'],['Root of D','',`√(${m(D)}) = [${2*q}] i`,`√${-D} = ${2*q}, and √(−1) = i`],['The formula','',`x = {${m(-b)} ± ${2*q}i/2} = [${m(p)}] ± [${q}] i`,'Divide both parts by 2.']])};
chapter('c11-complex','Complex Numbers and Quadratic Equations',11,4,'√(−1) does not exist on the number line. So let’s step off the line!',[
les('Powers of i',Th('Turn a quarter turn, four times. Where are you?',['Back at the start','At the opposite side'],0,'i works like a quarter turn: i⁴ = 1.'),
 P('Start at 1. Each time you multiply by i, the arrow makes a quarter turn.',{n:0},[['n','Power',0,12]],s=>arg([[Math.round(Math.cos(s.n*Math.PI/2))*3,Math.round(Math.sin(s.n*Math.PI/2))*3]],4)+eqn(`i${us(s.n)} = ${PW[s.n%4]}`),'i² = −1, i³ = −i, i⁴ = 1. Then it starts again.',[
  ['Reach −1 with a power bigger than 4.',s=>s.n>4&&s.n%4===2,'i⁶ or i¹⁰.','The arrow must point left.'],['Reach −i.',s=>s.n%4===3,'The arrow points down.','Three quarter turns.']]),
 [ip(7),ip(18),ip(101)],i=>ip(R(5,i<4?40:300)),
 ['Divide the power by 4. The rest decides.',['rest 0: 1','rest 1: i','rest 2: −1','rest 3: −i'],ip(35)],
 ['i² = −1','i⁴ = 1'],'√(−4) × √(−9) = 2i × 3i = −6, not √36.','Alternating current is worked out with i.','Find i²⁰²⁶.'),
les('Adding and multiplying',Th('(2 + 3i) + (4 + i) = ?',['6 + 4i','10i','6 + 3i'],0,'Real with real, i with i. Like apples and bananas.'),
 P('z = 2 + i is blue. Choose w = a + bi (yellow). The red arrow is the sum.',{a:1,b:1},[['a','a',-5,5],['b','b',-5,5]],s=>arg([[2,1,'','#44749f'],[s.a,s.b,'','#c9992e'],[2+s.a,1+s.b,'z + w']],8)+eqn(`(2 + i) + (${ci(s.a,s.b)}) = ${ci(2+s.a,1+s.b)}`),'A complex number is a point: a steps sideways, b steps up. Adding means walking both ways one after the other.',[
  ['Make the sum 6 + 4i.',s=>s.a===4&&s.b===3,'2 + 4 = 6 and 1 + 3 = 4.','Look at each part alone.'],['Make the sum 0.',s=>s.a===-2&&s.b===-1,'w = −z.','The opposite way.']]),
 [ad(3,4,2,-6,0),ad(5,-2,1,-7,1),mu(2,3,4,-1)],i=>i%3?mu(nz(-5,5),nz(-5,5),nz(-5,5),nz(-5,5)):ad(nz(-9,9),nz(-9,9),nz(-9,9),nz(-9,9),i%2),
 ['Multiply like brackets, then put −1 for i².',['Real part: ac − bd','i part: ad + bc'],mu(3,-2,1,5)],
 ['(a + bi)(c + di) = (ac − bd) + (ad + bc)i'],'The product of the two i parts becomes a real number.','Turning pictures in games.','Multiply (1 + i)(1 + i). Surprised?'),
les('Conjugate, modulus and division',Th('What is (3 + 4i)(3 − 4i)?',['25','−7','9 − 16i'],0,'9 + 16 = 25. The i parts cancel. That is why the conjugate is so useful.'),
 P('The length of the arrow is the modulus |z|. Choose a and b.',{a:1,b:2},[['a','a',0,12],['b','b',0,12]],s=>arg([[s.a,s.b]],13)+eqn(`|${ci(s.a,s.b)}| = √(${s.a}² + ${s.b}²) = ${fx(Math.hypot(s.a,s.b),2)}`),'It is Pythagoras again: a sideways, b up.',[
  ['Make |z| = 5 with both parts bigger than 0.',s=>s.a*s.b===12&&s.a+s.b===7,'3 and 4 make 5.','9 + 16 = 25'],['Make |z| = 13 with both parts bigger than 0.',s=>s.a*s.b===60&&s.a+s.b===17,'5 and 12 make 13.','169 = 25 + ?']]),
 [mo(3,-4),dv(1,2,3,-1),dv(2,-1,1,4)],i=>i%2?dv(nz(-3,4),nz(-3,3),nz(-5,5),nz(-5,5)):(([a,b])=>mo(a*pick([1,-1]),b*pick([1,-1])))(shuffle(pick([[3,4],[6,8],[5,12],[8,15],[7,24],[9,12],[20,21]]))),
 ['Division: multiply above and below by the conjugate of the bottom.',['Conjugate of a + bi is a − bi.','(a + bi)(a − bi) = a² + b²','|z| = √(a² + b²)'],dv(3,1,2,-3)],
 ['z × conjugate of z = |z|²'],'|3 − 4i| = 5, not √(9 − 16).','The strength of a radio signal is a modulus.','Find |5 + 12i| and |−5 − 12i|.'),
les('Quadratic equations without real roots',Th('x² + 4 = 0. In Class 10 we said “no real roots”. And now?',['x = 2i or x = −2i','Still none'],0,'(2i)² = 4 × i² = −4. It works!'),
 P('This is y = x² − 4x + c. When the curve floats above the axis, the roots have an i part.',{c:3},[['c','c',0,13]],s=>{const D=16-4*s.c;return plane(8,[['f',x=>x*x-4*x+s.c]],'parabola')+eqn(`D = ${m(D)}`)+eqn(D<0?`x = 2 ± ${fx(Math.sqrt(-D)/2,2)}i`:`x = ${dc(2-Math.sqrt(D)/2).slice(0,5)} or x = ${dc(2+Math.sqrt(D)/2).slice(0,4)}`)},'The two roots are always conjugates: a + bi and a − bi.',[
  ['Make the roots 2 ± 3i.',s=>s.c===13,'2² + 3² = 13.','D must be −36.'],['Make one double root.',s=>s.c===4,'(x − 2)² = 0.','D = 0']]),
 [qc(2,3),qc(-1,2),qc(3,5)],()=>qc(nz(-6,6),R(1,7)),
 ['Use the same formula. Write √(−D) as √D × i.',['D = b² − 4ac','D &lt; 0: x = {−b ± √(−D) i/2a}'],qc(4,1)],
 ['Every quadratic equation has two complex roots.'],'√(−36) = 6i, not −6.','Vibrations that die out, like a guitar string.','Solve x² + 2x + 5 = 0 and check one root.')]);
}
